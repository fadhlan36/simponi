import Link from "next/link";
import { notFound } from "next/navigation";
import { PoniMascot } from "@/components/characters";
import { IconArrowRight } from "@/components/icons";

const sections = {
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
    <div className="rounded-xl border bg-card p-6 sm:p-10">
      <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <PoniMascot className="w-[130px] shrink-0 sm:w-[160px]" />

        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Segera hadir</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">{content.title}</h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            {content.description}
          </p>

          <Link
            href="/dashboard"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Balik ke Beranda
            <IconArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}