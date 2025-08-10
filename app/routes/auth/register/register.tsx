import type { Route } from "./+types/register";
import RegisterCard from "~/components/auth/register-card";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Register" }, { name: "description", content: "Register" }];
}

const register = () => {
  return (
    <div className="flex min-h-auth items-center justify-center p-4">
      <RegisterCard />
    </div>
  );
};

export default register;
