import type { DashboardData, Goal, Transaction } from "@/lib/types";

const DAY = 24 * 60 * 60 * 1000;

function daysAgo(days: number) {
  return new Date(Date.now() - days * DAY).toISOString();
}

function daysAhead(days: number) {
  return new Date(Date.now() + days * DAY).toISOString();
}

const coreGoals: Goal[] = [
  {
    id: "goal-kamera",
    title: "Tabungan Kamera",
    emoji: "📷",
    targetAmount: 6_800_000,
    savedAmount: 3_000_000,
    deadline: daysAhead(170),
    createdAt: daysAgo(120),
  },
  {
    id: "goal-headphone",
    title: "Headphone Baru",
    emoji: "🎧",
    targetAmount: 2_000_000,
    savedAmount: 1_500_000,
    deadline: daysAhead(90),
    createdAt: daysAgo(75),
  },
  {
    id: "goal-bali",
    title: "Liburan ke Bali",
    emoji: "🌴",
    targetAmount: 5_000_000,
    savedAmount: 1_200_000,
    deadline: daysAhead(300),
    createdAt: daysAgo(60),
  },
];

const demoTimeline: { days: number; amount: number; note: string | null }[] = [
  { days: 2, amount: 500_000, note: "Nabung lagi" },
  { days: 8, amount: 300_000, note: "Sisihkan uang jajan" },
  { days: 16, amount: 250_000, note: null },
  { days: 23, amount: 400_000, note: "Bonus proyek kecil" },
  { days: 30, amount: 300_000, note: null },
  { days: 44, amount: 250_000, note: "Nabung mingguan" },
  { days: 58, amount: 300_000, note: "Nabung bulanan" },
  { days: 76, amount: 250_000, note: null },
  { days: 90, amount: 200_000, note: "Sisa uang jalan" },
  { days: 104, amount: 250_000, note: "Awal mula tabungan kamera" },
];

const demoTransactions: Transaction[] = demoTimeline.map((item, index) => ({
  id: `tx-demo-${index}`,
  goalId: "goal-kamera",
  type: "deposit",
  amount: item.amount,
  note: item.note,
  createdAt: daysAgo(item.days),
}));

const withinDays = (iso: string, days: number) =>
  Date.now() - new Date(iso).getTime() <= days * DAY;

const demoDeposits = demoTransactions.filter((tx) => tx.type === "deposit");

export const demoDashboardData: DashboardData = {
  profile: {
    id: "demo-user",
    name: "Fadhlan",
    email: "demo@simponi.app",
    avatarUrl: null,
  },
  goals: coreGoals,
  transactions: demoTransactions,
  activeGoalId: "goal-kamera",
  monthlyDeposit: demoDeposits
    .filter((tx) => withinDays(tx.createdAt, 30))
    .reduce((sum, tx) => sum + tx.amount, 0),
  monthlyAverage: Math.round(
    demoDeposits
      .filter((tx) => withinDays(tx.createdAt, 365))
      .reduce((sum, tx) => sum + tx.amount, 0) / 12,
  ),
  isDemo: true,
};

export const demoCredentials = {
  email: "demo@simponi.app",
  password: "simponi123",
};
