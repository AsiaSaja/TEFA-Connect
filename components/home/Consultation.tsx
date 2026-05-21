'use client'
import React, { useState } from "react";

export default function Consultation() {
  const [formData, setFormData] = useState({
    institution: "",
    service: "Pendampingan TEFA",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.institution && formData.details) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ institution: "", service: "Pendampingan TEFA", details: "" });
      }, 3000);
    }
  };

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="bg-primary-container rounded-[2rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative shadow-2xl">
          {/* Decorative background shapes */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-secondary rounded-full opacity-20 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-secondary-container rounded-full opacity-10 blur-3xl" />

          {/* Left Column: Info */}
          <div className="flex-1 text-on-primary relative z-10">
            <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg mb-6 text-white leading-tight">
              Butuh Pendampingan Strategis untuk TEFA Anda?
            </h2>
            <p className="font-body-lg text-body-lg mb-10 text-on-primary-container leading-relaxed opacity-90">
              Tim ahli One Solusi Indonesia (OSI) siap mendampingi SMK Anda untuk bertransformasi menjadi Teaching Factory yang mandiri, kompetitif, dan terstandarisasi industri global.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary-container text-3xl">assignment</span>
                <div>
                  <h4 className="font-bold text-white">Kurikulum Standar Industri</h4>
                  <p className="text-caption text-on-primary-container">Penyelarasan materi ajar dengan kompetensi nyata industri.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary-container text-3xl">precision_manufacturing</span>
                <div>
                  <h4 className="font-bold text-white">Tata Kelola & Standarisasi Lab</h4>
                  <p className="text-caption text-on-primary-container">Desain laboratorium dan unit produksi standar industri global.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Form */}
          <div className="flex-1 w-full relative z-10">
            <div className="bg-white/10 backdrop-blur-lg border border-white/15 p-8 rounded-3xl shadow-xl max-w-lg mx-auto">
              <h3 className="font-headline-md text-headline-md text-white mb-6 text-center">
                Ajukan Pendampingan
              </h3>
              {submitted ? (
                <div className="bg-secondary-container/20 border border-secondary-container/30 rounded-2xl p-6 text-center text-white">
                  <span className="material-symbols-outlined text-secondary-container text-5xl mb-4">check_circle</span>
                  <h4 className="font-bold text-lg mb-2">Permohonan Terkirim!</h4>
                  <p className="text-caption text-on-primary-container">Tim kami akan menghubungi Anda dalam waktu 1x24 jam.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-caption text-white font-bold mb-2">Nama Institusi / SMK</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: SMK Negeri 1 Jakarta"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-secondary-container transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-caption text-white font-bold mb-2">Layanan yang Dibutuhkan</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-primary border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-secondary-container transition-all"
                    >
                      <option className="bg-primary text-white" value="Pendampingan TEFA">Pendampingan TEFA</option>
                      <option className="bg-primary text-white" value="Kurikulum Industri">Penyelarasan Kurikulum Industri</option>
                      <option className="bg-primary text-white" value="Standar Lab">Standarisasi Lab Industri</option>
                      <option className="bg-primary text-white" value="Kemitraan Industri">Kemitraan Ekosistem Industri</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-caption text-white font-bold mb-2">Detail Kebutuhan</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Jelaskan kebutuhan pendampingan institusi Anda..."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-secondary-container transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-secondary-container text-on-secondary-container font-label-md py-4 rounded-xl font-bold shadow-lg hover:bg-white hover:text-primary transition-all active:scale-98"
                  >
                    Kirim Permohonan Konsultasi
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}