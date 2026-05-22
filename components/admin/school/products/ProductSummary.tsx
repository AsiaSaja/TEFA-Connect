const summaryData = [
  {
    icon: "inventory",
    iconBg: "bg-primary/20",
    iconColor: "text-on-primary-container",
    label: "Total Produk",
    value: "28",
    note: "+3 bulan ini",
    noteColor: "text-secondary-fixed-dim",
    cardBg: "bg-primary-container",
    textColor: "text-on-primary-container",
    labelColor: "text-on-primary-container/60",
    border: "border-primary/20",
  },
  {
    icon: "check_circle",
    iconBg: "bg-green-100",
    iconColor: "text-green-700",
    label: "Produk Aktif",
    value: "18",
    note: "Siap dipasarkan",
    noteColor: "text-on-surface-variant",
    cardBg: "bg-white",
    textColor: "text-on-surface",
    labelColor: "text-on-surface-variant",
    border: "border-outline-variant",
  },
  {
    icon: "hourglass_empty",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-700",
    label: "Approval Pending",
    value: "6",
    note: "Menunggu tinjauan",
    noteColor: "text-on-surface-variant",
    cardBg: "bg-white",
    textColor: "text-on-surface",
    labelColor: "text-on-surface-variant",
    border: "border-outline-variant",
  },
  {
    icon: "warning",
    iconBg: "bg-red-100",
    iconColor: "text-red-700",
    label: "Stok Menipis",
    value: "4",
    note: "Segera perbarui stok",
    noteColor: "text-error",
    cardBg: "bg-white",
    textColor: "text-error",
    labelColor: "text-on-surface-variant",
    border: "border-outline-variant",
  },
];

export default function ProductSummary() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
      {summaryData.map((item) => (
        <div
          key={item.label}
          className={`${item.cardBg} p-6 rounded-xl border ${item.border} shadow-sm hover:shadow-md transition-all hover:scale-[1.02]`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 ${item.iconBg} rounded-lg`}>
              <span className={`material-symbols-outlined ${item.iconColor}`}>
                {item.icon}
              </span>
            </div>
            <span className={`text-caption ${item.labelColor} font-medium`}>
              {item.label}
            </span>
          </div>
          <h4 className={`font-headline-md text-headline-md ${item.textColor}`}>
            {item.value}
          </h4>
          <p className={`text-caption ${item.noteColor} mt-2`}>{item.note}</p>
        </div>
      ))}
    </div>
  );
}
