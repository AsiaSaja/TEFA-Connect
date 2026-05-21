"use client";

import { useState } from "react";

interface ProductTabsProps {
  productSlug: string;
}

interface TabData {
  description: string;
  specs: string[];
  benefits: string[];
  reviews: { name: string; role: string; comment: string; rating: number }[];
}

const PRODUCTS_TAB_DATA: Record<string, TabData> = {
  "robotic-arm-kit-industrial-grade": {
    description: "Robotic Arm Kit Industrial Grade dirancang khusus untuk pembelajaran praktis robotika tingkat menengah dan tinggi. Kit ini menggunakan komponen berkualitas industri untuk mensimulasikan lingkungan otomatisasi pabrik yang nyata. Dilengkapi dengan motor servo presisi tinggi, struktur paduan aluminium tebal, dan controller board yang mendukung berbagai platform pemrograman.",
    specs: [
      "Material: Paduan Aluminium Anodized Tebal 3mm (Aluminum Alloy)",
      "Derajat Kebebasan (DoF): 6 Axis Degrees of Freedom",
      "Payload Kapasitas: Maksimum 500g",
      "Motor Penggerak: Metal Gear Digital Servo MG996R / DS3218",
      "Interface Koneksi: USB, Bluetooth, Serial UART",
      "Catu Daya: Adaptor DC 12V 5A (Sudah termasuk)",
      "Dukungan Platform: Arduino IDE, ROS (Robot Operating System), Python, Scratch"
    ],
    benefits: [
      "Pemahaman mendalam konsep kinematika robot 6 axis",
      "Pengalaman langsung pemrograman sistem kontrol industri",
      "Integrasi sensor pintar untuk deteksi objek otomatis",
      "Sertifikat kompetensi perakitan dari SMK mitra bekerjasama dengan OSI"
    ],
    reviews: [
      { name: "Budi Santoso", role: "Guru Produktif SMK", comment: "Sangat membantu untuk praktikum siswa SMK. Material kokoh dan dokumentasi lengkap!", rating: 5 },
      { name: "Rian Hidayat", role: "Mahasiswa Teknik Elektro", comment: "Kualitas motor servo sangat baik. Presisi pergerakannya luar biasa!", rating: 5 },
      { name: "Dewi Anggraini", role: "Instruktur Laboratorium", comment: "Pengiriman cepat dan support teknis dari SMK Negeri 1 Surabaya sangat responsif.", rating: 4 }
    ]
  },
  "plc-trainer-kit-standard": {
    description: "PLC Trainer Kit Standard adalah media pembelajaran pemrograman PLC yang ringkas dan tangguh. Menggunakan PLC Omron/Siemens standar industri, kit ini menyediakan I/O simulator lengkap, sakelar input, indikator LED, dan potensiometer analog untuk mensimulasikan logika kontrol industri.",
    specs: [
      "Tipe PLC: Omron CP1E atau Siemens S7-1200 (Sesuai varian)",
      "Jumlah I/O: 12 Input Digital, 8 Output Digital, 2 Analog I/O",
      "Power Supply: Built-in Switching Power Supply 24V DC 3A",
      "Interface Pemrograman: USB / Ethernet RJ45",
      "Case: Hardcase aluminium koper portabel tahan benturan"
    ],
    benefits: [
      "Penguasaan Ladder Diagram & FBD (Function Block Diagram)",
      "Pemecahan masalah sistem kontrol industri secara real-time",
      "Kompatibel dengan modul HMI dan SCADA pihak ketiga",
      "Dilengkapi modul praktikum lengkap (kurikulum SMK-Industri)"
    ],
    reviews: [
      { name: "Ahmad Fauzi", role: "Kaprodi Otomasi Industri", comment: "Pelatihan PLC menjadi jauh lebih mudah dengan trainer box ringkas ini. Sangat direkomendasikan!", rating: 5 },
      { name: "Siti Rahma", role: "Praktisi Automasi", comment: "Komponen yang dipakai asli standar industri. Sangat baik untuk bridging ke dunia kerja.", rating: 5 }
    ]
  },
  "iot-advanced-sensor-kit": {
    description: "IoT Advanced Sensor Kit dirancang untuk membangun pemahaman kuat tentang konsep Internet of Things (IoT). Berisi 15+ modul sensor industri presisi tinggi dengan mikrokontroler ESP32 terintegrasi, siap dihubungkan ke platform cloud IoT populer.",
    specs: [
      "Controller: ESP32 Wi-Fi + Bluetooth SoC Development Board",
      "Paket Sensor: Sensor suhu/kelembaban presisi tinggi, MQ gas, ultrasonik, RFID, LDR, tanah kelembaban, dll.",
      "Protokol Komunikasi: MQTT, HTTP, WebSockets",
      "Layar Tampilan: OLED 0.96 inch & LCD 16x2 I2C",
      "Platform Cloud: ThingsBoard, Blynk, AWS IoT, Antares"
    ],
    benefits: [
      "Kemampuan merancang arsitektur data sensor IoT dari nol",
      "Pemrograman visual dashboard monitoring data cloud secara real-time",
      "Implementasi peringatan otomatis (Email/Telegram notifications)",
      "Akses eksklusif ke video panduan perakitan terstruktur"
    ],
    reviews: [
      { name: "Hendrik Prasetyo", role: "IoT Developer", comment: "Sensor-sensornya lengkap sekali. Library ESP32 nya sudah disediakan tinggal pakai.", rating: 5 },
      { name: "Yusuf M.", role: "Siswa SMK RPL", comment: "Berhasil buat smart home sederhana dalam waktu 3 hari dengan kit ini!", rating: 5 }
    ]
  },
  "precision-3d-printer-smk-ed": {
    description: "Precision 3D Printer SMK Edition merupakan printer 3D presisi tinggi berdesain tangguh dan aman untuk keperluan edukasi. Dengan fitur kalibrasi otomatis dan enclosure semi-tertutup, printer ini sangat cocok untuk mencetak purwarupa proyek siswa.",
    specs: [
      "Volume Cetak: 220 x 220 x 250 mm",
      "Kecepatan Cetak: Hingga 150 mm/s",
      "Resolusi Lapisan: 0.05 - 0.4 mm",
      "Bahan Filament: PLA, ABS, PETG, TPU (Diameter 1.75mm)",
      "Extruder: Dual-gear Direct Extruder dengan Nozzle suhu tinggi 300C",
      "Fitur Keamanan: Auto-resume cetak setelah mati listrik & deteksi filament habis"
    ],
    benefits: [
      "Pemahaman proses Rapid Prototyping dan manufaktur aditif",
      "Kemampuan mengubah file CAD 3D menjadi produk fisik nyata",
      "Hasil cetak presisi tinggi dengan tingkat toleransi minim",
      "Komunitas dukungan teknis langsung dari siswa SMK Bandung"
    ],
    reviews: [
      { name: "Wawan Hermawan", role: "Guru Teknik Pemesinan", comment: "Rangka kokoh dan kalibrasi otomatisnya berjalan sangat baik. Hasil cetak halus.", rating: 5 },
      { name: "Fitri N.", role: "Desainer Produk", comment: "Direct extruder sangat membantu saat mencetak bahan lentur seperti TPU.", rating: 4 }
    ]
  },
  "mobile-robot-autonomous": {
    description: "Mobile Robot Autonomous (AGV Kit) adalah robot roda 3/4 yang dirancang untuk pembelajaran navigasi robot mandiri (SLAM). Dilengkapi dengan sensor LiDAR presisi tinggi dan kamera depth, robot ini mampu memetakan ruangan dan menghindari rintangan secara real-time.",
    specs: [
      "Mikrokontroler: Raspberry Pi 4 Model B (4GB RAM) + STM32 Driver Board",
      "Sensor Navigasi: 360-degree LiDAR (Jarak deteksi 12m) + Depth Camera",
      "Motor: High-torque Encoder DC Motors dengan suspensi mandiri",
      "Sistem Operasi: ROS Melodic / Noetic & Ubuntu Linux",
      "Baterai: Rechargeable Li-Ion 12V 6000mAh (Daya tahan 2-3 jam)"
    ],
    benefits: [
      "Penguasaan konsep SLAM (Simultaneous Localization and Mapping)",
      "Pemrograman algoritma navigasi otomatis (path planning)",
      "Integrasi sensor fusion untuk kestabilan pergerakan robot",
      "Siap pakai untuk kompetisi robotika regional & nasional"
    ],
    reviews: [
      { name: "Dr. Eng. Heri Kusuma", role: "Dosen Robotika", comment: "Sangat baik untuk riset perguruan tinggi maupun praktikum lanjut di SMK unggulan.", rating: 5 },
      { name: "Taufik H.", role: "Juara Kontes Robot Indonesia", comment: "Kit SLAM paling terjangkau dengan performa LiDAR yang sangat akurat.", rating: 5 }
    ]
  }
};

const DEFAULT_TAB_DATA: TabData = {
  description: "Produk unggulan berkualitas tinggi karya siswa-siswi SMK Mitra TEFA Connect. Produk telah melewati uji kontrol kualitas ketat untuk menjamin fungsionalitas dan ketahanan optimal dalam menunjang kebutuhan belajar maupun operasional industri.",
  specs: [
    "Kategori Produk: TEFA Vocational Standard",
    "Jaminan Kualitas: Lulus uji kontrol mutu internal SMK & Pembina Industri",
    "Isi Paket: Unit utama produk, panduan perakitan, dan kartu garansi resmi",
    "Layanan Purna Jual: Konsultasi gratis perbaikan & operasional dari tim SMK mitra"
  ],
  benefits: [
    "Membantu meningkatkan kompetensi berbasis industri",
    "Mendukung program pemberdayaan pendidikan vokasi Indonesia",
    "Kualitas setara industri dengan harga yang kompetitif",
    "Dilengkapi dokumentasi lengkap dan panduan pemakaian interaktif"
  ],
  reviews: [
    { name: "Siswa SMK Mandiri", role: "Pengguna Produk", comment: "Bangga menggunakan produk buatan anak bangsa. Kualitas tidak kalah dengan barang impor!", rating: 5 },
    { name: "Instansi Pemerintah", role: "Pembeli Korporasi", comment: "Sangat puas dengan kualitas pengerjaan dan ketepatan waktu pengiriman.", rating: 5 }
  ]
};

export default function ProductTabs({ productSlug }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<"deskripsi" | "spesifikasi" | "benefit" | "ulasan">("deskripsi");
  
  const tabData = PRODUCTS_TAB_DATA[productSlug] || DEFAULT_TAB_DATA;

  const tabsList = [
    { id: "deskripsi", label: "Deskripsi" },
    { id: "spesifikasi", label: "Spesifikasi" },
    { id: "benefit", label: "Output / Benefit" },
    { id: "ulasan", label: `Ulasan (${tabData.reviews.length})` }
  ] as const;

  return (
    <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden shadow-sm">
      {/* Tabs Header Row */}
      <div className="flex border-b border-outline-variant bg-surface-container/30 overflow-x-auto scrollbar-none">
        {tabsList.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 text-sm font-semibold whitespace-nowrap cursor-pointer transition-all border-b-4 ${
                isActive
                  ? "border-[#002147] text-[#002147] bg-white font-bold"
                  : "border-transparent text-on-surface-variant hover:text-[#002147] hover:bg-white/50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tabs Content */}
      <div className="p-6 md:p-8">
        {activeTab === "deskripsi" && (
          <div className="space-y-4">
            <h3 className="font-headline-md text-body-lg font-bold text-[#002147]">
              Tentang Produk Ini
            </h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              {tabData.description}
            </p>
            {/* Warning / Recommendation Note box described in tabs design section */}
            <div className="border-l-4 border-emerald-500 bg-emerald-50/40 px-6 py-4 rounded-r-xl mt-6">
              <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">verified</span>
                Rekomendasi Pembelajaran
              </p>
              <p className="text-sm text-emerald-950 font-medium leading-relaxed">
                Sangat cocok digunakan di laboratorium vokasi SMK, politeknik, maupun pusat riset sebagai sarana pembelajaran langsung berbasis kasus nyata industri (PjBL).
              </p>
            </div>
          </div>
        )}

        {activeTab === "spesifikasi" && (
          <div className="space-y-4">
            <h3 className="font-headline-md text-body-lg font-bold text-[#002147] mb-4">
              Spesifikasi Lengkap
            </h3>
            <div className="border border-outline-variant/60 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <tbody>
                  {tabData.specs.map((spec, idx) => {
                    const [label, val] = spec.split(": ");
                    return (
                      <tr
                        key={idx}
                        className={idx % 2 === 0 ? "bg-surface-container/20" : "bg-white"}
                      >
                        <td className="px-5 py-3.5 font-bold text-[#002147] w-1/3 border-b border-outline-variant/40">
                          {label}
                        </td>
                        <td className="px-5 py-3.5 text-on-surface-variant border-b border-outline-variant/40">
                          {val || "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "benefit" && (
          <div className="space-y-4">
            <h3 className="font-headline-md text-body-lg font-bold text-[#002147] mb-4">
              Keluaran Pembelajaran & Keunggulan
            </h3>
            <ul className="space-y-3">
              {tabData.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-on-surface-variant leading-relaxed">
                  <span className="material-symbols-outlined text-emerald-500 font-bold text-base mt-0.5">
                    check_circle
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "ulasan" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-md text-body-lg font-bold text-[#002147]">
                Ulasan Pembeli ({tabData.reviews.length})
              </h3>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="font-extrabold text-sm text-on-surface">4.8</span>
                <span className="text-xs text-on-surface-variant">/ 5.0 rating rata-rata</span>
              </div>
            </div>

            <div className="divide-y divide-outline-variant/60">
              {tabData.reviews.map((rev, idx) => (
                <div key={idx} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <div>
                      <h4 className="font-bold text-sm text-[#002147]">
                        {rev.name}
                      </h4>
                      <p className="text-xs text-on-surface-variant font-medium">
                        {rev.role}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className="material-symbols-outlined text-xs"
                          style={{
                            fontVariationSettings: i < rev.rating ? "'FILL' 1" : "'FILL' 0",
                            color: i < rev.rating ? "#EAB308" : "#D1D5DB"
                          }}
                        >
                          star
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed italic bg-surface-container/20 p-4 rounded-xl">
                    &quot;{rev.comment}&quot;
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
