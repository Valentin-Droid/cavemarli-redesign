import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

export default async function AdminPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in?redirect_url=/admin/dashboard");
  }

  redirect("/admin/dashboard");
}
