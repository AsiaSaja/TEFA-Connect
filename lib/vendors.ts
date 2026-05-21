export interface ProjectKarya {
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface VendorReview {
  reviewerName: string;
  rating: number;
  comment: string;
}

export interface VendorProfile {
  name: string;
  location: string;
  rating: string;
  reviewsCount: number;
  productsCount: number;
  transactionsCount: string;
  yearsActive: string;
  joinedDate: string;
  badge: string;
  bannerImage: string;
  logoImage: string;
  about: string;
  departments: string;
  address: string;
  projects: ProjectKarya[];
  reviews: VendorReview[];
}

export function getVendorSlug(providerName: string): string {
  return providerName
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export const VENDORS_DATA: Record<string, VendorProfile> = {
  "smk-negeri-1-surabaya": {
    name: "SMK Negeri 1 Surabaya",
    location: "Surabaya, Jawa Timur",
    rating: "4.9",
    reviewsCount: 120,
    productsCount: 15,
    transactionsCount: "500+",
    yearsActive: "2 Thn",
    joinedDate: "Member sejak 2022",
    badge: "SMK Pusat Keunggulan",
    bannerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKUVMemPPpq5ENUQetnjkbEdNvAH0BI5j0lcchYwGhIlQP1F7AKuihSNPYdDrNg1XNSHNLrDIwqVJKlZB_sWFRaWPtil6biMSeyMX_JF6vHo2WC2WpSqkpc0yGX--w9ijqWFP9y_GXPWimuaw8GNye1A148ft7LJOnDryea-O77TOaFVbM-2W-f1efIPWCiIOPBzC9BJk_Ax7sBU-1Bc5FO_l5Y0thveuyfM4M-4DFRMQAo3Om9m-RPa2B3MRrrGGo8OR40jJvr1w",
    logoImage: "https://lh3.googleusercontent.com/aida-public/AB6AXu4rOR-Bmazr13Zr1ZofXpxNOZTxQJJHYORnuA60_fa-PYBVwb9-6BTKZvJpnfMCJYYwyPdK6NfudFfcFT4cPIFRxwXXZgHRPT2Yv-m-h4e5drb0NNuCOCSdjTHm0r5eB9bhQnxXctrNQWCsJk-2cgBnF3oa7-Y-mhu9RV77S1tFV__FP5DjuZ8HFH6jyTJaVi0dy09hHfZdQITgEOiAtOKr6rgg4bOqiWEpmOQQ_uigdxTIraGoDSyv7etdSJ7CBGdwWVn1ItAO8c",
    about: "Pusat Keunggulan (Center of Excellence) di bidang Teknik Elektronika dan Mechatronics. Kami berfokus pada produksi modul pembelajaran IoT dan jasa perakitan PCB industri.",
    departments: "Teknik Audio Video, Teknik Elektronika Industri, Sistem Informatika Jaringan.",
    address: "Jl. SMEA No.4, Wonokromo, Surabaya",
    projects: [
      {
        title: "Sistem Monitoring Pertanian Cerdas",
        category: "IoT & AgriTech",
        description: "Implementation of IoT in local community farms to optimize water usage and soil health.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCu8Y8iXeFLkI3QzSBr2vqA-QuSyv6B9U0WMIxYjdSkzj0ofa47v_FD2QNI8uLfcf_Y4QkzYuQTK8s_7B3iR-RUHNd40UoyRUHbHzus4q3t3fqywaRO2jsrIdwyzMml5IfSCrI48yQET6uJVZTQCwvpo44xlvO96_7eKc9r1h3Hr5Fues3n36pR0XhL_VhiR7IhVHuG4p176ViwuCgfKEF4V_4S8T90ZaAFHvoFmqE9WuzkGplpy_LkxZ1ghyGPkOxxZ7tA1ufrGpI"
      },
      {
        title: "Assembly Line Automation",
        category: "Automation",
        description: "Partnership with local manufacturing for sensor calibration and line optimization.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByMGMb-KlFY7bEFzNf2XE31eWyvqC16wa6GDdwAesAdCVirbi8iQA5ZZ-0jxc4h5kpqcyXcmIYUwgI0K1OhA0JjA9_VSvuq3T-0GPUSUMrSRw8VEqtBzx_EL3N6xtQursCVtvEfPSF6y6REew2RPpy_w9vTUHFy10yGZ9eiQvx3zry37yzfpliMVIhzcyzOBjPS4vAxNZpniNU4wKI8DKmX82oxfUjDHriNUavhkgjixsZRwuquXG7rvzbVg88STqAkRNB8wXE0IA"
      }
    ],
    reviews: [
      {
        reviewerName: "PT. Rekayasa Industri Digital",
        rating: 5,
        comment: "Kualitas perakitan PCB dari SMK Negeri 1 Surabaya sangat konsisten. Standar industrinya terjaga dengan baik, cocok untuk mitra produksi skala menengah."
      },
      {
        reviewerName: "Andi Mahendra (CV Tech Solutions)",
        rating: 4,
        comment: "Training kit yang kami pesan sangat membantu teknisi baru kami dalam memahami fundamental IoT. Produk dikemas dengan sangat profesional."
      }
    ]
  }
};

export const DEFAULT_VENDOR_PROFILE = (name: string): VendorProfile => {
  const reviewsCount = Math.floor(Math.random() * 80) + 15;
  const rating = (4.5 + Math.random() * 0.49).toFixed(1);
  return {
    name,
    location: "Indonesia",
    rating,
    reviewsCount,
    productsCount: 6,
    transactionsCount: "100+",
    yearsActive: "1 Thn",
    joinedDate: "Member sejak 2023",
    badge: "SMK Mitra TEFA",
    bannerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9Cwe9c692C9SnCb2O_0m8CE6fM3lVUqYTSTDkEcPNUv4A_Regv2qGTU70eqy_qFGBQMmGG1ilpuupfGpAvVCzZ3B3WjcAE29rteIE8OXXEqTVIXKtNfvdKvZumEQkvfbleyPhi0Yyato4YWwcqbRovRhNar0vddosvimhfvbQ_EQfo9hxk2D1SLn4FJy4T1RYp0qgTpyYnAfuxt2sRWWT4jrk1ApwyXGgyPl6N82XfOhTZ6CgxhE5Hz_KgzIm_tjKKGRSgA4KEYQ",
    logoImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4rOR-Bmazr13Zr1ZofXpxNOZTxQJJHYORnuA60_fa-PYBVwb9-6BTKZvJpnfMCJYYwyPdK6NfudFfcFT4cPIFRxwXXZgHRPT2Yv-m-h4e5drb0NNuCOCSdjTHm0r5eB9bhQnxXctrNQWCsJk-2cgBnF3oa7-Y-mhu9RV77S1tFV__FP5DjuZ8HFH6jyTJaVi0dy09hHfZdQITgEOiAtOKr6rgg4bOqiWEpmOQQ_uigdxTIraGoDSyv7etdSJ7CBGdwWVn1ItAO8c",
    about: `Pendidikan vokasi unggulan ${name} berdedikasi tinggi untuk menciptakan lulusan kompeten melalui praktek produksi langsung berstandar industri dengan Teaching Factory (TEFA).`,
    departments: "Teknik Elektronika, Multimedia, Teknik Mesin.",
    address: "Kawasan Vokasi TEFA, Indonesia",
    projects: [
      {
        title: "Pilar IoT Vocational Hub",
        category: "IoT & Networking",
        description: "Penerapan sistem otomasi dasar dan monitoring sensor berbiaya terjangkau untuk UKM.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCu8Y8iXeFLkI3QzSBr2vqA-QuSyv6B9U0WMIxYjdSkzj0ofa47v_FD2QNI8uLfcf_Y4QkzYuQTK8s_7B3iR-RUHNd40UoyRUHbHzus4q3t3fqywaRO2jsrIdwyzMml5IfSCrI48yQET6uJVZTQCwvpo44xlvO96_7eKc9r1h3Hr5Fues3n36pR0XhL_VhiR7IhVHuG4p176ViwuCgfKEF4V_4S8T90ZaAFHvoFmqE9WuzkGplpy_LkxZ1ghyGPkOxxZ7tA1ufrGpI"
      }
    ],
    reviews: [
      {
        reviewerName: "Budi Santoso (Mitra Vokasi)",
        rating: 5,
        comment: "Sangat puas dengan kerjasama TEFA yang konsisten menghasilkan modul berkualitas tinggi."
      }
    ]
  };
};

export function getVendorBySlug(slug: string): VendorProfile {
  if (VENDORS_DATA[slug]) {
    return VENDORS_DATA[slug];
  }

  // De-slugify to obtain a readable name fallback
  const fallbackName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return DEFAULT_VENDOR_PROFILE(fallbackName);
}
