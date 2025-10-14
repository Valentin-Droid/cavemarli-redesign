/**
 * API Route for image upload
 * POST /api/upload - Upload an image to /public/uploads
 */

import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { requireAuth } from "@/lib/auth";

/**
 * Validate image file by checking magic bytes (file signature)
 * This prevents users from uploading malicious files disguised as images
 */
function isValidImageFile(buffer: Buffer): boolean {
  // Check minimum buffer size
  if (buffer.length < 12) return false;

  // JPEG magic bytes: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return true;
  }

  // PNG magic bytes: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return true;
  }

  // GIF magic bytes: 47 49 46 38 (GIF8)
  if (
    buffer[0] === 0x47 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x38 &&
    (buffer[4] === 0x37 || buffer[4] === 0x39) && // 7 or 9 (GIF87a or GIF89a)
    buffer[5] === 0x61 // a
  ) {
    return true;
  }

  // WebP magic bytes: 52 49 46 46 ... 57 45 42 50 (RIFF...WEBP)
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return true;
  }

  return false;
}

export async function POST(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const folder = (formData.get("folder") as string) || "products";

    if (!file) {
      return NextResponse.json({ error: "Aucun fichier fourni" }, { status: 400 });
    }

    // Validate folder name (security: only allow specific folders)
    const allowedFolders = ["products", "events", "blog"];
    if (!allowedFolders.includes(folder)) {
      return NextResponse.json(
        { error: "Dossier de destination non autorisé" },
        { status: 400 }
      );
    }

    // Validate file size FIRST (2MB max - optimized for web)
    const maxSize = 2 * 1024 * 1024; // 2MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "Fichier trop volumineux. Maximum 2MB" },
        { status: 400 }
      );
    }

    // Validate minimum file size (avoid empty/corrupted files)
    const minSize = 100; // 100 bytes
    if (file.size < minSize) {
      return NextResponse.json(
        { error: "Fichier trop petit ou corrompu" },
        { status: 400 }
      );
    }

    // Validate file extension (security: double-check beyond MIME type)
    const fileExtension = file.name.split(".").pop()?.toLowerCase();
    const allowedExtensions = ["jpg", "jpeg", "png", "webp", "gif"];
    if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
      return NextResponse.json(
        { error: "Extension de fichier non autorisée. Utilisez JPG, PNG, WebP ou GIF" },
        { status: 400 }
      );
    }

    // Validate MIME type (can be spoofed, but good first check)
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Type de fichier non autorisé. Utilisez JPG, PNG, WebP ou GIF" },
        { status: 400 }
      );
    }

    // Convert file to buffer for magic byte validation
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Validate file signature (magic bytes) - most secure check
    if (!isValidImageFile(buffer)) {
      return NextResponse.json(
        { error: "Le fichier n'est pas une image valide" },
        { status: 400 }
      );
    }

    // Generate unique filename with sanitized name
    const timestamp = Date.now();
    const sanitizedName = file.name
      .replace(/[^a-zA-Z0-9.-]/g, "_")
      .replace(/\.+/g, ".")
      .toLowerCase();
    const filename = `${timestamp}-${sanitizedName}`;

    // Create folder if it doesn't exist
    const uploadDir = join(process.cwd(), "public", "uploads", folder);
    await mkdir(uploadDir, { recursive: true });

    // Save file to disk
    const filepath = join(uploadDir, filename);
    await writeFile(filepath, buffer);

    // Return public URL
    const publicUrl = `/uploads/${folder}/${filename}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      filename,
    });
  } catch (error) {
    console.error("Error uploading file:", error);
    return NextResponse.json({ error: "Erreur lors de l'upload du fichier" }, { status: 500 });
  }
}
