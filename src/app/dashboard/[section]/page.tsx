import Link from "next/link";
import { notFound } from "next/navigation";
import { ChibiGirl } from "@/components/characters";
import { IconArrowRight, IconSparkle } from "@/components/icons";

const sections = {
  target: {
    title: "Target Saya",
    description:
      "Semua impianmu akan dikumpulkan di sini — lengkap dengan progress bar dan tanggal target.",
  },
  riwayat: {
    title: "Riwayat",
    description:
      "Catatan lengkap setiap setoran dan penarikan, biar kamu bisa lihat perjalanan tabunganmu.",
  },
  profil: {
    title: "Profil",
    description: "Atur nama, foto, dan info akun kamu.",
  },
  pengaturan: {
    title: "Pengaturan",
    description: "Preferensi aplikasi, pengingat menabung, dan keamanan akun.",
  },
} as const;

type SectionKey = keyof typeof sections;

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const content = sections[section as SectionKey];

  if (!content) notFound();

  return (
    <div className="animate-rise rounded-[1.75rem] border border-grape/10 bg-gradient-to-br from-lavender/80 via-cream-deep to-blush/60 p-6 shadow-soft sm:p-10">
      <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <ChibiGirl className="w-[150px] shrink-0 animate-float-slow sm:w-[190px]" />
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-pill bg-white/80 px-3 py-1 text-[11px] font-extrabold text-grape-ink">
            <IconSparkle className="size-3.5" />
            Segera hadir
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-grape-ink sm:text-3xl">
            {content.title}
          </h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed font-semibold text-ink-soft">
            {content.description}
          </p>
          <Link
            href="/dashboard"
            className="group mt-5 inline-flex items-center gap-2 rounded-pill bg-gradient-to-r from-grape to-lilac px-5 py-2.5 text-xs font-extrabold text-white shadow-[0_14px_26px_-16px_rgba(109,63,224,0.9)] transition hover:brightness-105"
          >
            Balik ke Beranda
            <IconArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
