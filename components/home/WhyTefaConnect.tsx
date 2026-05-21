import React from "react";
import Image from "next/image";

export default function WhyTefaConnect() {
  const reasons = [
    {
      icon: "hub",
      title: "Menghubungkan SMK dengan pasar nyata",
      desc: "Produk sekolah tidak lagi hanya berakhir di laboratorium, tapi menjangkau konsumen industri sesungguhnya.",
    },
    {
      icon: "payments",
      title: "Mendukung transaksi online",
      desc: "Sistem pembayaran terintegrasi yang aman untuk mempermudah operasional unit usaha sekolah.",
    },
    {
      icon: "groups",
      title: "Didampingi praktisi industri",
      desc: "Setiap layanan dan training diawasi langsung oleh expert dari One Solusi Indonesia (OSI).",
    },
    {
      icon: "trending_up",
      title: "Meningkatkan portofolio siswa",
      desc: "Pengalaman mengerjakan proyek riil yang meningkatkan daya saing lulusan di bursa kerja.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left side – collage images */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="rounded-2xl overflow-hidden h-64 relative bg-gradient-to-br from-primary/20 to-secondary/20 group">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400"
                  alt="Student Team Collaboration"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-40 relative bg-gradient-to-br from-tertiary/20 to-secondary/20 group">
                <Image
                  src="https://images.unsplash.com/photo-1560785496-3c9d2787718e?auto=format&fit=crop&q=80&w=400"
                  alt="Vocational Green Agriculture"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden h-40 relative bg-gradient-to-br from-primary/20 to-tertiary/20 group">
                <Image
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400"
                  alt="IoT Engineering Student"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-64 relative bg-gradient-to-br from-secondary/20 to-primary/20 group">
                <Image
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=400"
                  alt="Professional Presentation"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-linear-to-tr from-primary/10 to-transparent pointer-events-none rounded-3xl" />
        </div>

        {/* Right side – reasons */}
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-8">
            Mengapa Memilih TEFA Connect?
          </h2>
          <div className="space-y-8">
            {reasons.map((reason, i) => (
              <div key={i} className="flex gap-6">
                <div className="shrink-0 w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <span className="material-symbols-outlined">{reason.icon}</span>
                </div>
                <div>
                  <h4 className="font-headline-md text-headline-md text-primary mb-2">{reason.title}</h4>
                  <p className="text-on-surface-variant">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}