"use client";

interface ServiceItem {
  name: string;
  icon: string;
}

const SERVICES: ServiceItem[] = [
  { name: "Website Development", icon: "web" },
  { name: "Mobile App Development", icon: "smartphone" },
  { name: "Sistem Informasi", icon: "terminal" },
  { name: "ERP / Odoo", icon: "inventory_2" },
  { name: "IoT Monitoring", icon: "sensors" },
  { name: "AI & Computer Vision", icon: "psychology" },
  { name: "Cybersecurity", icon: "security" },
  { name: "Dashboard Analytics", icon: "dashboard" },
  { name: "CRM & POS", icon: "point_of_sale" },
  { name: "Konsultasi IT", icon: "business_center" }
];

export default function SolutionsCategories() {
  return (
    <section className="py-24 bg-surface-bright">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display-lg text-headline-lg font-bold text-primary">
            Layanan Transformasi Digital
          </h2>
          <div className="h-1.5 w-24 bg-secondary rounded-full mx-auto"></div>
        </div>

        {/* Grid Lists */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.name}
              className="p-6 rounded-2xl bg-white border border-outline-variant hover:shadow-lg transition-all group cursor-pointer text-center flex flex-col items-center justify-center gap-2"
            >
              <div className="w-16 h-16 bg-primary-fixed rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <span className="material-symbols-outlined text-primary text-3xl">
                  {service.icon}
                </span>
              </div>
              <p className="font-label-md text-label-md text-primary font-semibold group-hover:text-secondary transition-colors mt-2">
                {service.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
