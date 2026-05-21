export interface PortfolioItem {
  id: number;
  title: string;
  slug: string;
  category: string; // One of: "Produk TEFA" | "Website" | "Mobile App" | "IoT" | "AI & Computer Vision" | "Training" | "Konsultasi TEFA" | "Pendampingan Industri"
  year: string;
  institution: string;
  type: "school" | "business"; // Used for selecting the correct icon
  description: string;
  image: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: "Smart Farming Sensor Hub",
    slug: "smart-farming-sensor-hub",
    category: "IoT",
    year: "2024",
    institution: "SMK Negeri 1 Surabaya",
    type: "school",
    description: "Implementasi sistem monitoring kelembapan tanah dan nutrisi otomatis berbasis LoRaWAN untuk greenhouse sekolah.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsjAsf2vin8gdAAn3K0a5pA7oXBju8yFl5m2qP2-Fq59ZnJDM4SLOxxZj1zO4tf8xR5ln62bxvSI9xy3xAk1pkjirW65bseJ2STFMHRif7tQ9Yq9od1ppS5mfLa0tLtk5c-INmR5PTGrG-iZNC2Vrur9ojBDz7bOqXpeUX8DYQtRlVZD--HWvzmopFZswDFVaLzvapdFuFob0Pj5yLMSd-yKNb1BQLiLs4Yj56lG2nLtL1ZYsXYeR7Ikww-fhjZdpM03oPtui_du8"
  },
  {
    id: 2,
    title: "TEFA E-Commerce Platform",
    slug: "tefa-e-commerce-platform",
    category: "Website",
    year: "2023",
    institution: "PT Rekayasa Industri",
    type: "business",
    description: "Pengembangan platform marketplace khusus untuk memasarkan produk-produk unggulan SMK ke pasar nasional.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDc30Ny4Qxj1rvdA1qU798_r9Hp6V7DjJHOjF4Z6Csga8KBlN9_87WK5yjEhPAClDsms-kvNbGxLG65177yp6UE1YfTIFKg2b1r6EqtaqGbrymnf1tdqXcwc31yUt59msT9Y-Iid1Dr0L6fTMGszkAWRzhQpyULZJhyOzu_86-JOxtb22Jtl2r7oXiWPtP7PalP62oJ6P28EdvxQ42bGf_NhLB9_zdoH2PMYhNhJM-ogZGtUJ2un68fXZbwTlWmCynWUVrVuM6bZsI"
  },
  {
    id: 3,
    title: "Attendance AI System",
    slug: "attendance-ai-system",
    category: "Mobile App",
    year: "2024",
    institution: "SMK Pusat Keunggulan",
    type: "school",
    description: "Aplikasi absensi siswa dan guru menggunakan pengenalan wajah berbasis AI untuk keamanan lingkungan sekolah.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBe07yZAYRdCQi79aP2l4moeAJGMA5GexIhIGFqUuwwrAiIULfFc2Z9koIUdwls-ntk0GO8eyjNWmI1HtWLvFT4Yzl4t2m2zJF9FsI8N2inXFdR24_gSbVAG1X7peYgwJliClVPFifFsIr1CvMdTzB2YYvuvpGQ5F7U-INhyXzuo4dl2_I61ya7OAXBpw7t9EkdyGEswhYPfmeig1voqMPNmtQzc3dBROJuJTGcsjIAMU4CytZLmBEJUVZTmW6klFWnUrgOsvGeIbg"
  },
  {
    id: 4,
    title: "Robotic Arm Kit Industrial Grade",
    slug: "robotic-arm-kit-industrial-grade",
    category: "Produk TEFA",
    year: "2024",
    institution: "SMK Negeri 1 Surabaya",
    type: "school",
    description: "Lengan robot edukasi dan industri kecil untuk simulasi penyusunan barang otomatis (pick and place).",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpuBmK5NN1a8VyMHNMXGjzXeoFlVt-7q42m_-A3JMUSsoG_jUluSvryPJ6VhCj2UCdgEcuVi-QtFeSxyA4rn1TC2VPJBh77o6pF9IGCRRwkW_zngFVpZ9HCZjMf4rHiRHs3FeZas0RepzpwqF9ls1OzBe4DRs4ker9MlV70w-NyRO7t4JmiGyTdvS5iHiyXRWbRzbt_IGqj-zisaNP_pgAsRKwnv43CKmO1FKeYEghn5USqzjiFOvmdp2GcXgCI5cgJoC6zuzJjbQ"
  },
  {
    id: 5,
    title: "PLC Trainer Kit Standard",
    slug: "plc-trainer-kit-standard",
    category: "Produk TEFA",
    year: "2023",
    institution: "SMK Negeri 2 Surakarta",
    type: "school",
    description: "Kit pelatihan PLC modular lengkap dengan modul simulasi konveyor untuk praktikum kelistrikan industri.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDanixUnrKNxj3Cax_pshmOnZb4jvHz_7GBTK3r6ydOAAAEoD4uOVUYpsG6dhqbLJ9neZMfJwQeeehLGED21D_Dh6CNSpGBotvi6yEEikWMXPvIlMprVWqYlnlVkCIZXj7-9QNhC2o_X0hINsrC7ENkKBPIXj1qQAXcIHQwezHVWxW3-5RWDGnRZidYsFA2CIflisZK7xPKxbG_05e9yGINyZkspy-RlFsZXVCnpVXzfNSZ3OkG9ZndLm-O1n5VFV7st9gURDP7QJc"
  },
  {
    id: 6,
    title: "Smart Hydroponic Kit",
    slug: "smart-hydroponic-kit",
    category: "IoT",
    year: "2024",
    institution: "SMK Negeri 1 Jakarta",
    type: "school",
    description: "Sistem IoT penyiram tanaman hidroponik otomatis berbasis aplikasi mobile untuk kelembapan dan nutrisi.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRZmKaQwjRppxIZKbyBzzZpmvFkOF6HfIedvhrl06f-IggjHJAaesdsaeYj497QOuNSHzYWIfVj7uFs-fISGVSabLdBnLYOd1V8jqfo8lkS_5HAZNYEzYpunZcGeN_6LNfVftXlC77YLDk_PYX--sa_1g2YobAvk_Ea2LCP3FFkfpZBThO9iKyRpWDetFU4_-fXPYzWVpyOvKLbJ-jRK1k0cRlij05IEgOPu0OrbQBBbVaSq3mHgwXzhlhFWRzdIEu57X-5u73KJY"
  },
  {
    id: 7,
    title: "Digital Transformation Bootcamp",
    slug: "digital-transformation-bootcamp",
    category: "Training",
    year: "2024",
    institution: "OSI Academy",
    type: "business",
    description: "Program pelatihan komprehensif bagi guru SMK untuk mengadopsi standar industri digital terkini.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBmYeTYOVFjZUHyvzlpZRNLKQNwRH1OuqHYCLNQdfBuyhB1kRRpJ-lwN489ZfvuSFvwGssHt5-sClUMvF5ACfqaodbEjS4ZWjE3pR3glOK1-PTTk8osmiEciqRdUs1Z5wyQ3NlWcXz2ClYWoe_lU_H6GTvb-aeMmLUrJA3CvoUa6dtHh_hf5sU9JfDk6BiGq-7Bsuo5eU3fuMt50_uJKLFAxJ329iC6JRbSfHb42Wvix8rWKgPg5wzr6_m_QlmNAYvBgc6KAqNAe8"
  },
  {
    id: 8,
    title: "Teaching Factory Redesign",
    slug: "teaching-factory-redesign",
    category: "Konsultasi TEFA",
    year: "2023",
    institution: "OSI Consultation Hub",
    type: "business",
    description: "Pendampingan penyelarasan tata letak laboratorium dan kurikulum SMK agar sesuai dengan alur manufaktur industri.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBe1noMeLvocUAxGFgd2FKAYlnT5GPPg5qCddpkI4pmz1uFMpHcUDOkXj-yYmSdxMH2olgGJT2XrADynQtPwJZUqbVWig1o4Tr_jRafyyaICfdbUkxe4iGiDAdyHTSBqFQZb-D3XpT65FGw4duZkjY9_eJYm2PsnT3tWnAgcJ5Dl1R6CwTTJTsx7kjZDHg0nzG2qelhvfHy7wff4WXgEKRhcGvZIGYc1URHRykqfKHE1G0JQ8IDO2iw3JPzjH8qVGwcoJ-js1dnqjQ"
  },
  {
    id: 9,
    title: "Automated Line Calibration",
    slug: "automated-line-calibration",
    category: "Pendampingan Industri",
    year: "2024",
    institution: "PT Rekayasa Industri",
    type: "business",
    description: "Program kemitraan industri untuk kalibrasi lini produksi otomatis bersama siswa dan guru produktif.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByMGMb-KlFY7bEFzNf2XE31eWyvqC16wa6GDdwAesAdCVirbi8iQA5ZZ-0jxc4h5kpqcyXcmIYUwgI0K1OhA0JjA9_VSvuq3T-0GPUSUMrSRw8VEqtBzx_EL3N6xtQursCVtvEfPSF6y6REew2RPpy_w9vTUHFy10yGZ9eiQvx3zry37yzfpliMVIhzcyzOBjPS4vAxNZpniNU4wKI8DKmX82oxfUjDHriNUavhkgjixsZRwuquXG7rvzbVg88STqAkRNB8wXE0IA"
  },
  {
    id: 10,
    title: "Quality Control Auto Inspector",
    slug: "quality-control-auto-inspector",
    category: "AI & Computer Vision",
    year: "2024",
    institution: "SMK Negeri 5 Malang",
    type: "school",
    description: "Sistem sortir produk cacat otomatis menggunakan kamera berkecepatan tinggi dengan modul klasifikasi AI.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfioHf9FixX3C9Ri6fT6T_tOJRnDCPEI0HI8lkJFZUPlz_1o8jJFowLFaHdXbHyChh2m3Fot59mERc6S83e2wUo1R0nLHOMq_wZb9_cCRW0kpuValxTSHZzCMtN9OiBuwUEQw4N32UFcZxbpI_WME0Cx9wXMyz4NM79aagCDlME1LkrAZcKJl2Jq3lLI3y5FIErH46KUTn14-zTnLtrIxWrUeiKTGxCsRrIEinOBGE3jQH7JDY9KfhWp8mCFhaLD6gmeOWQxXgAZU"
  }
];
