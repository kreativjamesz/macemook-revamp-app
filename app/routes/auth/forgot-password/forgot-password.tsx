import type { Route } from "./+types/forgot-password"
import ForgotPasswordCard from "~/components/auth/forgot-password-card"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Forgot Password" },
    { name: "description", content: "Reset your password" },
  ]
}

export default function ForgotPasswordRoute() {
  return (
    <div className="flex min-h-auth items-center justify-center p-4">
      <ForgotPasswordCard />
    </div>
  )
}


