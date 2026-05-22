import React from "react";
import Image from "next/image"

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

const testimonialData: Testimonial[] = [
  {
    quote:
      "TEFA Connect telah mengubah cara SMK kami memandang produk buatan siswa. Sekarang kami memiliki platform profesional untuk memasarkannya.",
    name: "Drs. Wahyu Hidayat",
    role: "Kepala Sekolah SMK Negeri 1 Jakarta",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuArmXuFVF0tvTnNU7cEKAVvlrz485L01ERyUjqrXN7ijl9Ia4T-QhORYOT16aWsXbDLktf6kwd4KK6JZxZl1LTqdvQscRFgzjLdeAq6X7skGl14tfdEEiQNmYC8jeDFfyBp4b3sgimRNLs70kim6ZNqF5J3kCpZEj1yBuIA65f1krlrOeSqaJJwzQJ5ZEZ30dj7gVhhrw4m5FyRTQryXkUo-FFgwQvh0hRS7-3TFrrIsgsn6aV_fPxdURjzp1tSMv3A0TTcsBMCecw",
  },
  {
    quote:
      "Materi trainingnya sangat relevan dengan industri. Mahasiswa kami jadi lebih siap kerja dan menguasai teknologi terbaru.",
    name: "Siti Aminah, M.Kom",
    role: "Guru Produktif IT",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAsZQMs-ifvigfuj-_gO27U2_v-Kkfn7c1PgQC8htKwXBoGHnY57L9EgZ2amM-WfjnfSzMI4iQgvHMAaTj10xTFnuW1d-j5P-7ryvp4-aqD08eeIklg6QKqGe-056NhXo338vGr0pYC9DImTNCUgfkwXibhIr4-PZM8Su5RedS91DOWcpP_hqL_ay_kLdr69-r4c8prORskYvT0bhYAQSXqkoH_sC3YpWqR_BYhltdtYkRkLfX3efMWXwU-V3DrYQWVnFHIRaL8V7o",
  },
  {
    quote:
      "Kami menemukan banyak talenta berkualitas melalui platform ini. Kolaborasi antara industri dan SMK menjadi jauh lebih efisien.",
    name: "Andi Pratama",
    role: "CEO PT. Global Tekno Solusi",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuClfsTbCwP-23rXPXQt6WSiiXjxpTx9XOcqjm-wD5rKhdE4czcXeCBtb6LLkV1i4ZYsaMVoxgs-wMLjfBOO_9Wwg4xyhhZAnvOI2zXZiSS6oNc3BXG751h4G0W_9E4ZcmVyZn6_b6SgIamKCxh0cpZNI-Q_f036UipCLmA9TpeguN5HL-GKVqsOPVHlKOGpd_v-1_h5IhTV_rjCHafjmiItaJmmlVn8IfZXW8WqSEjILqVgAtxhUEbqwTBr5sAYt0teOCNmgQHhm48",
  },
];

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-white p-10 rounded-2xl shadow-sm border border-outline-variant hover:shadow-md transition-all">
    <div className="flex text-yellow-500 mb-6">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          star
        </span>
      ))}
    </div>
    <p className="text-body-md italic text-on-surface-variant mb-8">{testimonial.quote}</p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
        <Image 
          width={48}
          height={48}
          className="w-full h-full object-cover" 
          src={testimonial.avatar} 
          alt={testimonial.name} 
          loading="lazy" 
        />
      </div>
      <div>
        <h5 className="font-bold text-primary">{testimonial.name}</h5>
        <p className="text-caption text-on-surface-variant">{testimonial.role}</p>
      </div>
    </div>
  </div>
);

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface-container-highest">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4">Apa Kata Mereka?</h2>
          <p className="text-on-surface-variant">
            Testimoni dari mitra yang telah berkembang bersama ekosistem TEFA Connect.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {testimonialData.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}