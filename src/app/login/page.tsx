import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/login-form";
import { PiggyMascot, PoniMascot } from "@/components/characters";
import { IconCheck, IconTarget, IconWallet } from "@/components/icons";
import { getSession } from "@/lib/auth";
import { demoCredentials } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/env";

export const metadata = {
  title: "Masuk — Simponi",
};

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  return (
    <main className="min-h-dvh bg-background">
      <div className="mx-auto grid min-h-dvh w-full max-w-6xl items-center gap-8 px-5 py-8 lg:grid-cols-[1fr_420px] lg:px-8">
        <section className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden rounded-xl border bg-card p-8 lg:flex">
          <div>
            <div className="flex items-center gap-2.5">
              <PiggyMascot className="w-8" />
              <span className="text-lg font-semibold">Simponi</span>
            </div>

            <h1 className="mt-10 max-w-sm text-3xl leading-tight font-semibold tracking-tight">
              Nabung kecil-kecil, impiannya besar-besar.
            </h1>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Satu tempat untuk mencatat setiap rupiah yang kamu sisihkan — ditemani
              Poni, maskot yang selalu menyemangati.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                { icon: IconTarget, text: "Target impian dengan progres" },
                { icon: IconWallet, text: "Riwayat setoran yang rapi" },
                { icon: IconCheck, text: "Ringkasan tabungan tiap bulan" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <span className="grid size-7 shrink-0 place-items-center rounded-md border bg-background">
                    <Icon className="size-4" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <PoniMascot
            priority
            className="pointer-events-none absolute -right-4 bottom-0 w-[280px]"
          />
        </section>

        <section className="w-full">
          <div className="mx-auto w-full max-w-[420px] rounded-xl border bg-card p-6 sm:p-7">
            <div className="mb-6 flex items-center gap-3 lg:hidden">
              <PiggyMascot className="w-9 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">Simponi</p>
                <p className="text-xs text-muted-foreground">Teman nabungmu</p>
              </div>
              <PoniMascot className="w-12 shrink-0" />
            </div>

            <div className="mb-6">
              <h2 className="text-xl font-semibold tracking-tight">Masuk ke akunmu</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Tabunganmu tersimpan aman dan hanya bisa diakses olehmu.
              </p>
            </div>

            <LoginForm
              demoMode={!isSupabaseConfigured}
              demoEmail={demoCredentials.email}
              demoPassword={demoCredentials.password}
            />
          </div>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Dengan masuk, kamu setuju menyisihkan uang untuk impianmu.
          </p>
        </section>
      </div>
    </main>
  );
}
