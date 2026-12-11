const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatRupiah(value: number) {
  return rupiah.format(Math.round(value)).replace(/\u00a0/g, "");
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(Math.round(value));
}

export function formatPercent(value: number, digits = 1) {
  const rounded = Number.isInteger(value) ? value : Number(value.toFixed(digits));
  return `${rounded.toString().replace(".", ",")}%`;
}

export function percentOf(saved: number, target: number) {
  if (target <= 0) return 0;
  return Math.min(100, (saved / target) * 100);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatShortDate(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
  });
}

export function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function localDayKey(iso: string) {
  return new Date(iso).toLocaleDateString("en-CA");
}

export function formatMonthYear(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
}

export function monthsUntil(iso: string) {
  const now = new Date();
  const target = new Date(iso);
  const days = Math.max(0, (target.getTime() - now.getTime()) / (24 * 60 * 60 * 1000));
  return Math.round(days / 30.44);
}

export function greeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 19) return "Selamat sore";
  return "Selamat malam";
}
