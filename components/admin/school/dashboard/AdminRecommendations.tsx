const recommendations = [
  {
    icon: "photo_camera",
    iconColor: "text-primary",
    title: "Foto Produk",
    description: "Tambahkan foto produk yang lebih baik untuk meningkatkan konversi.",
  },
  {
    icon: "description",
    iconColor: "text-primary",
    title: "Deskripsi Lengkap",
    description: "Lengkapi deskripsi produk Anda agar pembeli lebih yakin.",
  },
  {
    icon: "school",
    iconColor: "text-secondary",
    title: "Marketing Training",
    description: "Ikuti training digital marketing khusus SMK bulan ini.",
  },
  {
    icon: "update",
    iconColor: "text-primary",
    title: "Update Stok",
    description: "Perbarui stok produk Meja Lab Vokasi secara berkala.",
  },
];

export default function AdminRecommendations() {
  return (
    <div className="bg-surface-bright p-stack-lg rounded-xl border border-secondary/20 shadow-sm">
      <div className="flex items-center gap-2 mb-4 text-secondary">
        <span className="material-symbols-outlined">tips_and_updates</span>
        <h4 className="font-headline-md text-headline-md">Rekomendasi Admin</h4>
      </div>

      <ul className="space-y-4">
        {recommendations.map((rec) => (
          <li
            key={rec.title}
            className="flex gap-4 p-3 rounded-lg hover:bg-white transition-colors cursor-pointer group"
          >
            <div className="mt-1">
              <span
                className={`material-symbols-outlined ${rec.iconColor} text-body-lg`}
              >
                {rec.icon}
              </span>
            </div>
            <div>
              <p className="font-semibold text-body-md text-primary">
                {rec.title}
              </p>
              <p className="text-caption text-on-surface-variant">
                {rec.description}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <button className="w-full mt-6 py-3 bg-secondary text-white font-bold rounded-lg hover:bg-primary transition-all active:scale-95 active:opacity-80">
        Lihat Semua Tips
      </button>
    </div>
  );
}
