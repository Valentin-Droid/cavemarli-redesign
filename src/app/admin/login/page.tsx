/**
 * Page de connexion admin avec Clerk
 */

import { SignIn } from "@clerk/nextjs";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <SignIn
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-2xl rounded-2xl",
            headerTitle: "text-2xl font-bold",
            headerSubtitle: "text-gray-600",
            formButtonPrimary:
              "bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors",
            formFieldInput:
              "rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500",
            footerActionLink: "text-blue-600 hover:text-blue-700 font-medium",
          },
        }}
        routing="path"
        path="/admin/login"
        redirectUrl="/admin/dashboard"
        signUpUrl="/admin/login"
      />
    </div>
  );
}
