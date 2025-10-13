/**
 * Redirection vers la page de connexion Clerk
 */

import { redirect } from "next/navigation";

export default function AdminLoginRedirect() {
  redirect("/sign-in?redirect_url=/admin/dashboard");
}
