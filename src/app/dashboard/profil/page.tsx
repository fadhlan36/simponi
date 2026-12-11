import { ProfileView } from "@/components/profile/profile-view";
import { requireSession } from "@/lib/auth";
import { getProfilePageData } from "@/lib/profile-data";

export const metadata = {
  title: "Profil — Simponi",
};

export default async function ProfilePage() {
  const session = await requireSession();
  const data = await getProfilePageData(session);

  return <ProfileView data={data} isDemo={session.isDemo} />;
}
