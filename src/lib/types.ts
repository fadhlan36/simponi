export type TransactionType = "deposit" | "withdraw";

export type Goal = {
  id: string;
  title: string;
  emoji: string;
  targetAmount: number;
  savedAmount: number;
  deadline: string | null;
  createdAt: string;
};

export type Transaction = {
  id: string;
  goalId: string | null;
  type: TransactionType;
  amount: number;
  note: string | null;
  createdAt: string;
};

export type Profile = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
};

export type DashboardData = {
  profile: Profile;
  goals: Goal[];
  transactions: Transaction[];
  activeGoalId: string | null;
  monthlyDeposit: number;
  monthlyAverage: number;
  isDemo: boolean;
};
