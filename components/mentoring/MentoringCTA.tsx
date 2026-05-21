"use client";

import React, { useState } from "react";

export default function MentoringCTA() {
  const [formData, setFormData] = useState({
    institution: "",
    package: "12-bulan",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.institution || !formData.notes) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ institution: "", package: "12-bulan", notes: "" });
      }, 4000);
    }, 1200);
  };

  return (
    <section id="pendampingan-cta" className="py-24 bg-surface-container-lowest">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="bg-primary p-8 md:p-20 rounded-[2.5rem] relative overflow-hidden shadow-2xl border border-white/10 grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Decorative radial glows */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-secondary rounded-full opacity-20 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary-container rounded-full opacity-15 blur-[100px] pointer-events-none" />

          {/* Left Column: CTA Info (6 cols) */}
          <div className="lg:col-span-7 relative z-10 space-y-6 text-white text-center lg:text-left">
            <span className="text-secondary-fixed font-bold font-label-md uppercase tracking-wider text-xs bg-white/10 px-4 py-1.5 rounded-full inline-block">
              Ajukan Kemitraan
            </span>
            <h2 className="font-display-lg text-3xl md:text-4xl lg:text-display-lg font-extrabold leading-tight">
              Bangun hubungan jangka panjang antara SMK dan Industri
            </h2>
            <p className="font-body-lg text-sm md:text-body-lg text-on-primary-container max-w-2xl opacity-90 leading-relaxed mx-auto lg:mx-0">
              Jangan tunda akselerasi Teaching Factory Anda. Hubungkan SMK Anda dengan ekosistem industri One Solusi Indonesia untuk menghasilkan lulusan berdaya saing global dan produk bernilai jual tinggi.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 pt-4 text-sm text-secondary-fixed font-semibold">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary-container text-2xl font-bold">verified_user</span>
                <span>Mentor Bersertifikat</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary-container text-2xl font-bold">handshake</span>
                <span>Jaringan Industri Luas</span>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Form (5 cols) */}
          <div className="lg:col-span-5 relative z-10 w-full max-w-md mx-auto">
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl text-white">
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-500/20 animate-scale-up">
                    <span className="material-symbols-outlined text-white text-3xl font-bold">check</span>
                  </div>
                  <h3 className="font-headline-md text-xl font-bold">Permohonan Terkirim!</h3>
                  <p className="text-xs text-on-primary-container opacity-85 leading-relaxed max-w-[280px] mx-auto">
                    Terima kasih. Tim konsultan industri kami akan segera menghubungi Anda kembali dalam 1x24 jam untuk koordinasi awal.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-headline-md text-lg font-bold border-b border-white/10 pb-3">
                    Formulir Pengajuan
                  </h3>
                  
                  {/* Institution input */}
                  <div>
                    <label className="block text-xs font-bold text-on-primary-container mb-2 uppercase tracking-wide">
                      Nama Sekolah / Institusi
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Masukkan nama sekolah..."
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-secondary-container transition-all"
                    />
                  </div>

                  {/* Package selector */}
                  <div>
                    <label className="block text-xs font-bold text-on-primary-container mb-2 uppercase tracking-wide">
                      Pilihan Skema Pembinaan
                    </label>
                    <select
                      value={formData.package}
                      onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-secondary-container transition-all appearance-none cursor-pointer"
                    >
                      <option className="bg-primary text-white" value="3-bulan">Pendampingan 3 Bulan</option>
                      <option className="bg-primary text-white" value="6-bulan">Pendampingan 6 Bulan</option>
                      <option className="bg-primary text-white" value="12-bulan">Pendampingan 12 Bulan (BLUD)</option>
                      <option className="bg-primary text-white" value="mengajar">Industri Mengajar</option>
                      <option className="bg-primary text-white" value="pbl">PBL Industri</option>
                      <option className="bg-primary text-white" value="magang">Magang Terstruktur</option>
                    </select>
                  </div>

                  {/* Notes / Message */}
                  <div>
                    <label className="block text-xs font-bold text-on-primary-container mb-2 uppercase tracking-wide">
                      Detail / Target Sekolah
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tuliskan target pengembangan TEFA sekolah Anda..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm focus:outline-none focus:border-secondary-container transition-all resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-secondary-container text-on-secondary-container font-label-md py-4 rounded-xl font-bold shadow-lg hover:bg-white hover:text-primary transition-all active:scale-95 duration-150 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent" />
                    ) : (
                      <>
                        Ajukan Pendampingan
                        <span className="material-symbols-outlined text-lg">send</span>
                      </>
                    )}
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
