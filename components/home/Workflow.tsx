export default function Workflow() {
  const steps = [
    { icon: "cloud_upload", label: "Step 1", title: "Upload produk/layanan" },
    { icon: "ads_click", label: "Step 2", title: "Pilih produk/training" },
    { icon: "credit_card", label: "Step 3", title: "Transaksi online" },
    { icon: "local_shipping", label: "Step 4", title: "Produk dikirim / Layanan dimulai" },
  ];

  return (
    <section className="py-20 bg-primary text-on-primary">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg mb-4">Cara Kerja Platform</h2>
          <p className="text-on-primary-container max-w-2xl mx-auto">
            Langkah mudah untuk memulai perjalanan digital Anda bersama TEFA Connect.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector line desktop */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-on-primary-container opacity-20 z-0" />
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 text-center">
              <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 border-8 border-primary-container">
                <span className="material-symbols-outlined text-4xl">{step.icon}</span>
              </div>
              <h4 className="font-headline-md text-headline-md mb-2">{step.label}</h4>
              <p className="font-label-md">{step.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}