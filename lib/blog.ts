export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
  readTime: number;
  views: number;
  featured?: boolean;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "1",
    slug: "strategi-membangun-tefa-smk-produktif",
    title: "Strategi Membangun TEFA SMK yang Produktif dan Terhubung Industri",
    excerpt: "Implementasi Teaching Factory bukan sekadar melengkapi fasilitas, melainkan membangun ekosistem yang selaras dengan standar operasional industri modern untuk menghasilkan lulusan siap kerja.",
    content: "Implementasi Teaching Factory bukan sekadar melengkapi fasilitas, melainkan membangun ekosistem yang selaras dengan standar operasional industri modern untuk menghasilkan lulusan siap kerja. Artikel ini membahas strategi komprehensif dalam membangun TEFA yang berkelanjutan dan produktif.",
    category: "TEFA",
    author: "Admin TEFA",
    date: "15 Okt 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCeKJOvdHZ71ZieJZqfxnaDN6OMwCiX_KVYSrP0f750PzE5gc6eEVihkH9avhOVd4HmGDa4e9FMIFCNS74kkWm33kskQoD59RLSSnzm3AEyMjThgq6g5IYTyDZUw2R0SCv8PzKn1rETEY079X5olv_G-D9OvwuO4Izhx_umTEr7CS_x2xriH7Bkl6wEGUSYp2UWptvwwn10BugAHRPxT73_rPP5JN1fZpM2oJffrx_U-LKqI-SdVSqgWP_j7HOzZIBpn63R3UEZX8Q",
    readTime: 8,
    views: 2450,
    featured: true
  },
  {
    id: "2",
    slug: "mengenal-iot-untuk-pemula-smk",
    title: "Mengenal Internet of Things untuk Pemula di SMK",
    excerpt: "Langkah awal memahami ekosistem IoT dan bagaimana implementasinya di laboratorium sekolah.",
    content: "Internet of Things (IoT) adalah fondasi teknologi masa depan yang perlu dipahami oleh siswa SMK. Artikel ini menjelaskan konsep dasar IoT, komponen-komponennya, dan cara mengimplementasikannya dalam pembelajaran praktis.",
    category: "IoT",
    author: "Admin TEFA",
    date: "12 Okt 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBbXddMLQwKsVPKQ2MRgaVjDerZkSfawxNQN3oPeuaH3ELgBSUaXQs-X_NHXbQ47ZZiK2-rwR-pRShySFckruh1zfB-GrDWIrFOnUa8QkH5zd3t1WMaUpDbVhnR0D6eIaufIYPCGaWbgCulfiU81Sp7Dut-cRrR_hwfraMJ56WvYCzskvJQiCdjHs0ckXRIfWSmFEUqDmhbDa1sfK2Ygd9uMPJ88kwE2F4nue_JuDXI-FnsdgxQq7ILqGop6L3L7M1QchZSAOtOLM",
    readTime: 6,
    views: 1850
  },
  {
    id: "3",
    slug: "pemanfaatan-ai-dalam-kurikulum-merdeka",
    title: "Pemanfaatan AI dalam Kurikulum Merdeka",
    excerpt: "Bagaimana kecerdasan buatan dapat membantu guru SMK dalam personalisasi pembelajaran siswa.",
    content: "Artificial Intelligence membuka peluang baru dalam personalisasi pembelajaran. Artikel ini mengeksplorasi bagaimana AI dapat diintegrasikan dalam Kurikulum Merdeka untuk meningkatkan efektivitas pengajaran dan pembelajaran.",
    category: "AI",
    author: "Pak Wahyu",
    date: "10 Okt 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_xvwbfsYZgXft6ctpI1AaugwOdRO4TZhMOzj8L4D0GZLvLIqUXc6BoQ7wJP4cdsqQnfWz6gZ8q_MFRyqsJGM6znPpk8J82cgNbcsjujZr6rMKUdwbp336BUHrLdoCi3KqOlmlOlrvmPJMxg9JJV-lIoJMgI6Tv6BowG-4Ucg7StLAp3AFrQCrm9C40sz-iBaL29Af9aNl1UT1ATahzWRt-E1b43F1wbz-3nydRgxrObDwBfOy3Gy1D6q8GKM7mD9zbZ-EzHlJps4",
    readTime: 7,
    views: 1320
  },
  {
    id: "4",
    slug: "pentingnya-keamanan-data-sekolah",
    title: "Pentingnya Keamanan Data Sekolah di Era Digital",
    excerpt: "Strategi praktis melindungi privasi data siswa dan integritas sistem informasi sekolah.",
    content: "Keamanan data menjadi prioritas utama di era digital. Artikel ini membahas strategi praktis untuk melindungi data sekolah, siswa, dan sistem informasi dari ancaman cyber yang terus berkembang.",
    category: "Cybersecurity",
    author: "Tim IT OSI",
    date: "08 Okt 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_I8lTdKaiS4S8tWlZ83E1eTyRu45o4UIjzDrSRz7RFrQhM9_fbZWtkeIZJPwBFqx3W3CzmCWWY1X4of7w5BtFLUnb3u1pTJjg4acpirAlwt5i8urb6ApxQv5rhfUc0MesRSHpdDqQptIJJxMMVX2TGhUCnhJTDUBoM5HuWJ8yTVTthZwquQNvCej1ppKTf05yLWJuo3YetPs6iGnXixisnun3oLi7RgzCopRNnDu0twrRTKqBtVd3hcUzMY7Qa_AgFj6v7dOzKyM",
    readTime: 6,
    views: 987
  },
  {
    id: "5",
    slug: "tren-pengembangan-aplikasi-mobile-2025",
    title: "Tren Pengembangan Aplikasi Mobile 2025",
    excerpt: "Teknologi lintas platform yang wajib dipelajari oleh siswa SMK jurusan PPLG.",
    content: "Mobile development terus berkembang dengan teknologi dan tren baru. Artikel ini menguraikan tren-tren terkini dalam pengembangan aplikasi mobile yang perlu diketahui oleh siswa SMK jurusan Pengembangan Perangkat Lunak dan Gim.",
    category: "Mobile",
    author: "Dev Team",
    date: "05 Okt 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEBc6eN5dFNxByQ-Y7ksJKg89ATqeqlVvPDPpAkns3_0Ue2DyqyYi1DSlzpR6DVzIl3OOjNniIKLqlOXLii_ulXqyPy-sDy7-GoTXu2nc0ZtKT0QsoGguP743mNGWj0vZb0SMck85smslkOpJlIARQwCqlb3o0npYMJ5e1VfMtyvsLgKYCL4v36HMNXPeKULnWx8GuPAJIXhQz6dlGKZhfMGW1XBy2IZUDMzeJsEIqA47NxkWixrH5P2bAhMKeofny1ITzJcBE_PE",
    readTime: 8,
    views: 1540
  },
  {
    id: "6",
    slug: "panduan-digitalisasi-smk-standar-dudi",
    title: "Panduan Digitalisasi SMK Sesuai Standar DUDI",
    excerpt: "Langkah-langkah implementasi digitalisasi sekolah yang sesuai dengan standar industri.",
    content: "Digitalisasi merupakan kebutuhan kritis bagi SMK modern. Panduan komprehensif ini menjelaskan langkah-langkah implementasi yang sesuai dengan standar industri dan kebutuhan dunia usaha.",
    category: "Sekolah",
    author: "Admin TEFA",
    date: "02 Okt 2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2EsZ4BjcZgmLZEbj_f0Jb1vJrQ_BlqyjQTGlo16xRD4yqjrnIdbYxAvnyM9dArAeM0ToLPouEJel78s6z4U5YAyq41PucKKvwrCxvAXB0DNhgqRZknqpMz4CjWWuE_nQWQ_qcvoVr8Ro3gBouW4UrRy-TrKNrXnWjpZcNOstgBnsJZsR_TQqYQgx1Np04U_1ziPAF0KXrLXcRS2_Fh2iCVBrMi3xp9rpKFq9AIxZXxR6tzMN9Z9dyyT4aEGTa4wofBFr4CkhrSgY",
    readTime: 10,
    views: 2100
  }
];

export const BLOG_CATEGORIES = [
  { name: "TEFA", count: 12 },
  { name: "Web Dev", count: 8 },
  { name: "IoT", count: 15 },
  { name: "AI", count: 5 },
  { name: "Sekolah", count: 10 },
  { name: "Industri", count: 20 }
];
