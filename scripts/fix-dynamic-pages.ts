import fs from "fs";
import path from "path";

const files = [
  "src/app/catalogue/vins/page.tsx",
  "src/app/catalogue/vins/[region]/page.tsx",
  "src/app/catalogue/spiritueux/page.tsx",
  "src/app/catalogue/spiritueux/[category]/page.tsx",
  "src/app/catalogue/page.tsx",
  "src/app/catalogue/nouveautes/page.tsx",
  "src/app/catalogue/champagnes/page.tsx",
  "src/app/blog/page.tsx",
  "src/app/admin/subscribers/page.tsx",
  "src/app/admin/products/page.tsx",
  "src/app/admin/messages/page.tsx",
  "src/app/admin/events/page.tsx",
  "src/app/admin/events/[id]/bookings/page.tsx",
  "src/app/admin/blog/page.tsx",
  "src/app/(public)/degustations/[slug]/reserver/page.tsx",
];

const dynamicExport = 'export const dynamic = "force-dynamic";\n';

for (const file of files) {
  const filePath = path.join(process.cwd(), file);

  if (!fs.existsSync(filePath)) {
    console.log(`❌ File not found: ${file}`);
    continue;
  }

  const content = fs.readFileSync(filePath, "utf-8");

  // Check if already has dynamic export
  if (content.includes("export const dynamic")) {
    console.log(`⏭️  Already dynamic: ${file}`);
    continue;
  }

  // Find the first non-import, non-comment line
  const lines = content.split("\n");
  let insertIndex = 0;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    // Skip imports, comments, and empty lines
    if (
      !trimmed ||
      trimmed.startsWith("import ") ||
      trimmed.startsWith("//") ||
      trimmed.startsWith("/*") ||
      trimmed.startsWith("*") ||
      trimmed === "*/"
    ) {
      insertIndex = i + 1;
    } else {
      break;
    }
  }

  // Insert the dynamic export
  lines.splice(insertIndex, 0, "", dynamicExport.trim());
  const newContent = lines.join("\n");

  fs.writeFileSync(filePath, newContent, "utf-8");
  console.log(`✅ Fixed: ${file}`);
}

console.log("\n✨ Done!");
