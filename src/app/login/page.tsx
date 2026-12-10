import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/login-form";
import { ChibiGirl, PiggyMascot } from "@/components/characters";
import { IconCheck, IconSparkle, IconTarget, IconWallet } from "@/components/icons";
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
    <main className="relative min-h-dvh overflow-hidden bg-cream">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-24 size-[420px] rounded-full bg-lavender/70 blur-3xl" />
        <div className="absolute top-1/3 -right-24 size-[360px] rounded-full bg-blush/60 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 size-[420px] rounded-full bg-mint/60 blur-3xl" />
      </div>

      <div className="relative mx-auto grid min-h-dvh w-full max-w-6xl items-center gap-8 px-5 py-8 lg:grid-cols-[1.02fr_1fr] lg:px-8">
        {/* Showcase panel */}
        <section className="relative hidden overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-lavender via-cream-deep to-blush/70 p-8 lg:block lg:min-h-[660px]">
          <div className="relative z-10">
            <div className="flex items-center gap-2.5">
              <span className="grid size-11 place-items-center rounded-2xl bg-white/80 shadow-soft">
                <PiggyMascot className="w-7" />
              </span>
              <span className="font-display text-2xl font-extrabold text-grape-ink">
                Simponi
              </span>
            </div>

            <h1 className="mt-8 max-w-sm font-display text-4xl leading-[1.15] font-extrabold text-grape-ink">
              Nabung kecil-kecil, impiannya besar-besar.
            </h1>
            <p className="mt-3 max-w-xs text-sm leading-relaxed font-semibold text-ink-soft">
              Satu tempat manis untuk mencatat setiap rupiah yang kamu sisihkan —
              ditemani Poni, maskot yang selalu menyemangati.
            </p>

            <ul className="mt-7 space-y-2.5">
              {[
                { icon: IconTarget, text: "Target impian dengan progress bar" },
                { icon: IconWallet, text: "Riwayat setoran yang rapi" },
                { icon: IconSparkle, text: "Poni, maskot penyemangat tiap hari" },
              ].map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex w-fit items-center gap-2.5 rounded-pill bg-white/70 py-2 pr-5 pl-2.5 text-xs font-extrabold text-grape-ink backdrop-blur"
                >
                  <span className="grid size-7 place-items-center rounded-full bg-grape/10">
                    <Icon className="size-4" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <ChibiGirl className="absolute -right-6 bottom-0 w-[300px] animate-float-slow drop-shadow-[0_24px_40px_rgba(109,63,224,0.25)]" />

          <div className="absolute bottom-10 left-8 flex items-center gap-3 rounded-2xl bg-white/85 px-4 py-3 shadow-soft backdrop-blur">
            <span className="grid size-9 place-items-center rounded-full bg-mint/80">
              <IconCheck className="size-4 text-mint-ink" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-grape-ink">Rp3.000.000 terkumpul</p>
              <p className="text-[11px] font-bold text-ink-muted">44,1% menuju kamera impian</p>
            </div>
          </div>

          <div aria-hidden="true" className="absolute top-10 right-10 size-16 rounded-full bg-lemon/80 blur-[1px]" />
        </section>

        {/* Form panel */}
        <section className="w-full">
          <div className="mx-auto w-full max-w-[430px] animate-rise rounded-[2rem] border border-grape/10 bg-white p-6 shadow-float sm:p-8">
            <div className="mb-6 flex items-center gap-3 lg:hidden">
              <PiggyMascot className="w-14" />
              <div>
                <p className="font-display text-xl font-extrabold text-grape-ink">Simponi</p>
                <p className="text-xs font-bold text-ink-muted">Teman nabungmu</p>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="font-display text-2xl font-extrabold text-grape-ink">
                Hai, selamat datang!
              </h2>
              <p className="mt-1 text-sm font-semibold text-ink-soft">
                Masuk dulu yuk, biar tabunganmu tetap tersimpan aman.
              </p>
            </div>

            <LoginForm
              demoMode={!isSupabaseConfigured}
              demoEmail={demoCredentials.email}
              demoPassword={demoCredentials.password}
            />
          </div>

          <p className="mt-5 text-center text-[11px] font-bold text-ink-muted">
            Dengan masuk, kamu setuju menyisihkan uang untuk impianmu. ✨
          </p>
        </section>
      </div>
    </main>
  );
}
