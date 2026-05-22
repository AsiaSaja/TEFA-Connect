'use client';

const documents = [
  {
    icon: "description",
    label: "MoU / PKS",
    note: "PDF/DOCX",
  },
  {
    icon: "gavel",
    label: "Legalitas Sekolah",
    note: "SK Izin Operasional",
  },
  {
    icon: "collections",
    label: "Foto Kegiatan TEFA",
    note: "Minimal 5 Foto",
  },
];

export default function MediaDocumentsForm() {
  return (
    <div className="bg-white p-8 rounded-xl border border-outline-variant shadow-sm">
      <div className="flex items-center gap-2 mb-6 text-primary">
        <span className="material-symbols-outlined">upload_file</span>
        <h3 className="font-headline-md text-headline-md">
          Media &amp; Dokumen Pendukung
        </h3>
      </div>

      {/* Logo & Banner Upload */}
      <div className="grid grid-cols-2 gap-gutter mb-8">
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-3">
            Logo Sekolah
          </label>
          <div className="border-2 border-dashed border-outline-variant rounded-xl p-6 flex flex-col items-center justify-center hover:bg-surface-container-low transition-colors cursor-pointer group">
            <span className="material-symbols-outlined text-4xl text-outline mb-2 group-hover:text-primary transition-colors">
              add_photo_alternate
            </span>
            <p className="font-label-md text-label-md text-on-surface-variant">
              Unggah Logo
            </p>
            <p className="text-[10px] text-outline mt-1 text-center">
              PNG/JPG up to 2MB (Rasio 1:1)
            </p>
          </div>
        </div>
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-3">
            Banner Sekolah
          </label>
          <div className="border-2 border-dashed border-outline-variant rounded-xl p-6 flex flex-col items-center justify-center hover:bg-surface-container-low transition-colors cursor-pointer group">
            <span className="material-symbols-outlined text-4xl text-outline mb-2 group-hover:text-primary transition-colors">
              image
            </span>
            <p className="font-label-md text-label-md text-on-surface-variant">
              Unggah Banner
            </p>
            <p className="text-[10px] text-outline mt-1 text-center">
              Landscape, min 1280x400px
            </p>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="space-y-4">
        <h4 className="font-label-md text-label-md text-primary font-bold">
          Dokumen Legalitas &amp; Kegiatan
        </h4>
        <div className="grid grid-cols-3 gap-4">
          {documents.map((doc) => (
            <div
              key={doc.label}
              className="border border-outline-variant rounded-lg p-4 flex flex-col items-center text-center bg-surface hover:border-secondary transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-secondary mb-2">
                {doc.icon}
              </span>
              <span className="font-label-md text-label-md block mb-1">
                {doc.label}
              </span>
              <span className="text-[10px] text-outline">{doc.note}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
