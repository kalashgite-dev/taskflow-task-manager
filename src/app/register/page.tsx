import { redirect } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import Logo from "@/components/Logo";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function RegisterPage() {
  if (await getCurrentUser()) redirect("/dashboard");
  return (
    <main className="mx-auto grid min-h-[80vh] max-w-md place-items-center px-6 py-10">
      <div className="w-full">
        <div className="mb-8 flex justify-center"><Logo /></div>
        <div className="glass rise rounded-3xl p-8">
          <h1 className="font-display text-3xl font-extrabold">Start your <span className="text-sunset">flow</span> 🚀</h1>
          <p className="mb-7 mt-2 text-sm text-white/60">Create an account and organise your work in seconds.</p>
          <AuthForm mode="register" />
        </div>
      </div>
    </main>
  );
}
