import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Simpan hasil navigasi di router client sebentar, supaya pindah-pindah
    // halaman terasa instan. Mutasi tetap memanggil revalidatePath().
    staleTimes: {
      dynamic: 30,
      static: 180,
    },
  },
};

export default nextConfig;
