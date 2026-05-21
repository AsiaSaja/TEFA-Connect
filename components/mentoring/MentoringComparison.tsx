"use client";

interface Criterion {
  name: string;
  threeMonth: boolean;
  sixMonth: boolean;
  twelveMonth: boolean;
}

const CRITERIA: Criterion[] = [
  { name: "Assessment Kesiapan Awal", threeMonth: true, sixMonth: true, twelveMonth: true },
  { name: "Sinkronisasi Kurikulum & Mentoring Guru", threeMonth: true, sixMonth: true, twelveMonth: true },
  { name: "Pembekalan & Mentoring Siswa", threeMonth: false, sixMonth: true, twelveMonth: true },
  { name: "Kurasi & Evaluasi Standar Produk", threeMonth: true, sixMonth: true, twelveMonth: true },
  { name: "Penyusunan SOP & Manajemen Mutu", threeMonth: false, sixMonth: true, twelveMonth: true },
  { name: "Integrasi Marketplace TEFA Connect", threeMonth: false, sixMonth: true, twelveMonth: true },
  { name: "Dashboard Performa & Laporan Bulanan", threeMonth: true, sixMonth: true, twelveMonth: true },
  { name: "Koneksi Industri Strategis Global", threeMonth: false, twelveMonth: true, sixMonth: false },
  { name: "Digital Marketing & Scale-Up Promosi", threeMonth: false, sixMonth: false, twelveMonth: true },
  { name: "Transformasi Pengelolaan BLUD Mandiri", threeMonth: false, sixMonth: false, twelveMonth: true },
];

export default function MentoringComparison() {
  const handleScrollToCTA = () => {
    const element = document.getElementById("pendampingan-cta");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 bg-surface-container-low border-y border-outline-variant/30">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-secondary font-bold font-label-md uppercase tracking-wider text-xs bg-secondary/10 px-4 py-1.5 rounded-full">
            Tabel Komparasi
          </span>
          <h2 className="font-headline-lg text-3xl md:text-headline-lg font-bold text-primary">
            Perbandingan Paket Pendampingan
          </h2>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Bandingkan detail spesifikasi dan benefit dari program akselerasi Teaching Factory 3 Bulan, 6 Bulan, hingga 12 Bulan.
          </p>
        </div>

        {/* Comparison Table Container */}
        <div className="overflow-x-auto rounded-[2rem] border border-outline-variant bg-surface shadow-xl">
          <table className="w-full border-collapse text-left min-w-[760px]">
            <thead>
              <tr className="bg-primary text-white border-b border-outline-variant">
                <th className="p-6 font-headline-md text-base md:text-lg font-bold w-2/5">
                  Kriteria Program Pembinaan
                </th>
                <th className="p-6 text-center font-headline-md text-base md:text-lg font-bold w-1/5">
                  Paket 3 Bulan
                </th>
                <th className="p-6 text-center font-headline-md text-base md:text-lg font-bold w-1/5 bg-secondary/10">
                  Paket 6 Bulan
                </th>
                <th className="p-6 text-center font-headline-md text-base md:text-lg font-bold w-1/5">
                  Paket 12 Bulan
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50 text-primary">
              {CRITERIA.map((criterion, idx) => (
                <tr 
                  key={idx} 
                  className={`hover:bg-surface-container-low transition-colors duration-150 ${
                    idx % 2 === 1 ? "bg-surface-container-low/30" : ""
                  }`}
                >
                  <td className="p-6 text-sm font-semibold text-primary">
                    {criterion.name}
                  </td>
                  <td className="p-6 text-center">
                    {criterion.threeMonth ? (
                      <span className="material-symbols-outlined text-green-600 text-2xl font-bold">
                        check_circle
                      </span>
                    ) : (
                      <span className="material-symbols-outlined text-outline-variant/40 text-2xl">
                        close
                      </span>
                    )}
                  </td>
                  <td className="p-6 text-center bg-secondary/5">
                    {criterion.sixMonth ? (
                      <span className="material-symbols-outlined text-green-600 text-2xl font-bold">
                        check_circle
                      </span>
                    ) : (
                      <span className="material-symbols-outlined text-outline-variant/40 text-2xl">
                        close
                      </span>
                    )}
                  </td>
                  <td className="p-6 text-center">
                    {criterion.twelveMonth ? (
                      <span className="material-symbols-outlined text-green-600 text-2xl font-bold">
                        check_circle
                      </span>
                    ) : (
                      <span className="material-symbols-outlined text-outline-variant/40 text-2xl">
                        close
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              
              {/* Button Action Row */}
              <tr className="bg-surface-container-low">
                <td className="p-6 text-sm font-bold text-on-surface-variant italic">
                  * Kebutuhan khusus dapat didiskusikan langsung.
                </td>
                <td className="p-6 text-center">
                  <button
                    onClick={handleScrollToCTA}
                    className="text-xs bg-primary text-white font-bold px-4 py-2.5 rounded-xl hover:brightness-110 active:scale-95 duration-200 transition-all cursor-pointer shadow-sm"
                  >
                    Pilih Paket
                  </button>
                </td>
                <td className="p-6 text-center bg-secondary/10">
                  <button
                    onClick={handleScrollToCTA}
                    className="text-xs bg-secondary text-white font-bold px-4 py-2.5 rounded-xl hover:brightness-110 active:scale-95 duration-200 transition-all cursor-pointer shadow-sm"
                  >
                    Pilih Paket
                  </button>
                </td>
                <td className="p-6 text-center">
                  <button
                    onClick={handleScrollToCTA}
                    className="text-xs bg-primary text-white font-bold px-4 py-2.5 rounded-xl hover:brightness-110 active:scale-95 duration-200 transition-all cursor-pointer shadow-sm"
                  >
                    Pilih Paket
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
