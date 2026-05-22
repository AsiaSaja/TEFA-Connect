'use client';

import Image from "next/image";
import { useState } from "react";

interface Product {
  name: string;
  sku: string;
  image: string;
  category: string;
  price: string;
  stock: string;
  stockWarning: boolean;
  approval: "Aktif" | "Menunggu Approval" | "Ditolak" | "Draft";
  visible: boolean;
  sold: number;
  actions: ("detail" | "edit" | "block" | "refresh" | "delete")[];
}

const products: Product[] = [
  {
    name: "Custom IoT Kit v2",
    sku: "SMK-ELE-001",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAmyhXdz_eh33WzAWKL5GDpAnCQgfFelokKxv4aGWPzF8vDhk8CFPu2ouo08LVpbNXUgtMNckuYV_fx8xeRGSdAC1GfW4F0gIBwTfpVJTu1805kcwErXgJeiK8UiTGvTCIelP6T-19y-q_PFdle0DGnd3JCl-D6SgKNSsQsCBFbMyR6MoZuQc9joCFFIuB63EphNe3OLPylITiInV1zxMY6xUGi3JV1tisE7xORtDjHFcav1DY37QVSIq2l46fy-fULZi38Jrjlx1Q",
    category: "Elektronika",
    price: "Rp 1.200.000",
    stock: "15 Unit",
    stockWarning: false,
    approval: "Aktif",
    visible: true,
    sold: 42,
    actions: ["detail", "edit", "block"],
  },
  {
    name: "Seragam Batik Eksklusif",
    sku: "SMK-FAS-002",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDX0OVk0LtfJ0dDEOiQr-DAzOLpT824iLrmTC_h9gZJ1k83uIeH2SxAuAvSPEHp3H2tX-jF61a49yTuEONmRfnRDPUxYsi9caRoN9xfry2Owk8WgV5os0ZBpHKbzxLpA969L5S3lYPdYFgXBSMAEvkCww7nLuWJoNOYtY5Ezkwy7ltr8Eeut9fKqhAlGbi7-PJIRtgBgwsIgyFfiBs1bXaDnGkArmnrODJGcE5XyuL5dOGSExUeReC5Ef06KeBp_z01jy8C3RcmJXI",
    category: "Tata Busana",
    price: "Rp 185.000",
    stock: "2 Unit",
    stockWarning: true,
    approval: "Menunggu Approval",
    visible: false,
    sold: 128,
    actions: ["detail", "edit", "block"],
  },
  {
    name: "Jasa Bubut Presisi",
    sku: "SMK-OTO-045",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBpjVjZ1vhjex4P5zXB_6Yl7G_eNI6k-gglQZAAUMWRAZHWkVT4KA6NKo3SV1gJvxJhExiYdWKpWHxeFVrkOWah4geEVCGGqkUHGJmF-IMxoJAkHQeB4TGney1g6rwQCsmJRABMDkBeRU7Q0CM9uqLsH_iE_j59tAR1cgU0h00Q8dCEJbl35u3od8MU_tkFbtjsFNJAZ3UJyiv0o_LwnPb3sK9oEK8dCj7q9OrZeLgsSZObAzQpsbMUcPJVTyt0Mlihq7XaDAiv3Fw",
    category: "Otomotif",
    price: "Rp 450.000",
    stock: "∞",
    stockWarning: false,
    approval: "Ditolak",
    visible: false,
    sold: 0,
    actions: ["detail", "refresh", "delete"],
  },
  {
    name: "Web Development Service",
    sku: "SMK-IT-011",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDtZOzs61A284Zti5_xAsaqKm7qEzbn1-eq8EpSHUntWmt3lXOpB09QgcJ8wioUX1pafZvSR4rkoFopX2B_U3LmwM4_M0pTEam96AdGw127HuaOdzxedvw9pMHX3RnNsMq1LixlHTIkXt3XinDZ8bxnyLKg8DK0N-S189pYstqY3jIxSwVRVLV1GDXu6ffKBtSc0-NWZsP8A78w37s3HGASkEaiR9LbHG796GESLqpcpjUjCLXUI9M2YZNQP-x8ar23k83X5IyeAoM",
    category: "Teknologi Informasi",
    price: "Rp 2.500.000",
    stock: "∞",
    stockWarning: false,
    approval: "Draft",
    visible: false,
    sold: 0,
    actions: ["detail", "edit", "delete"],
  },
];

const approvalStyles: Record<string, string> = {
  Aktif: "bg-green-100 text-green-800 border-green-200",
  "Menunggu Approval": "bg-amber-100 text-amber-800 border-amber-200",
  Ditolak: "bg-red-100 text-red-800 border-red-200",
  Draft: "bg-slate-200 text-slate-800 border-slate-300",
};

const actionIcons: Record<string, { icon: string; title: string; hoverClass: string }> = {
  detail: { icon: "visibility", title: "Detail", hoverClass: "hover:text-primary hover:bg-surface-container-high" },
  edit: { icon: "edit", title: "Edit", hoverClass: "hover:text-primary hover:bg-surface-container-high" },
  block: { icon: "block", title: "Nonaktifkan", hoverClass: "hover:text-error hover:bg-error-container/20" },
  refresh: { icon: "refresh", title: "Ajukan Ulang", hoverClass: "hover:text-primary hover:bg-surface-container-high" },
  delete: { icon: "delete", title: "Hapus", hoverClass: "hover:text-error hover:bg-error-container/20" },
};

function ToggleSwitch({
  enabled,
  disabled,
}: {
  enabled: boolean;
  disabled?: boolean;
}) {
  const [on, setOn] = useState(enabled);
  return (
    <button
      onClick={() => !disabled && setOn(!on)}
      disabled={disabled}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${on ? "bg-secondary" : "bg-outline-variant"}`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          on ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default function ProductTable() {
  return (
    <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-container-low border-b border-outline-variant">
            <tr>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                Produk
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                Kategori
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">
                Harga
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-center">
                Stok
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                Approval
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-center">
                Tampil
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-center">
                Terjual
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {products.map((product) => (
              <tr
                key={product.sku}
                className="hover:bg-surface-container-low/50 transition-colors"
              >
                {/* Product */}
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-4">
                    <div className="h-14 w-14 rounded-lg bg-surface-container-high overflow-hidden border border-outline-variant flex-shrink-0 relative">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-body-md text-body-md font-semibold text-primary">
                        {product.name}
                      </p>
                      <p className="text-caption text-on-surface-variant">
                        SKU: {product.sku}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-surface-container-high text-primary font-label-md text-[12px] rounded-full">
                    {product.category}
                  </span>
                </td>

                {/* Price */}
                <td className="px-6 py-4 text-right">
                  <p className="font-body-md text-body-md font-bold text-primary">
                    {product.price}
                  </p>
                </td>

                {/* Stock */}
                <td className="px-6 py-4 text-center">
                  <p
                    className={`font-body-md text-body-md ${
                      product.stockWarning
                        ? "text-error font-semibold"
                        : "text-on-surface"
                    }`}
                  >
                    {product.stock}
                  </p>
                </td>

                {/* Approval */}
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      approvalStyles[product.approval]
                    }`}
                  >
                    {product.approval}
                  </span>
                </td>

                {/* Toggle */}
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center">
                    <ToggleSwitch
                      enabled={product.visible}
                      disabled={product.approval === "Ditolak"}
                    />
                  </div>
                </td>

                {/* Sold */}
                <td className="px-6 py-4 text-center font-body-md text-body-md text-on-surface">
                  {product.sold} Terjual
                </td>

                {/* Actions */}
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end items-center space-x-2">
                    {product.actions.map((action) => {
                      const config = actionIcons[action];
                      return (
                        <button
                          key={action}
                          className={`p-2 text-on-surface-variant ${config.hoverClass} rounded-lg transition-all`}
                          title={config.title}
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            {config.icon}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant flex items-center justify-between">
        <p className="font-body-md text-body-md text-on-surface-variant">
          Menampilkan 1-4 dari 28 produk
        </p>
        <div className="flex items-center space-x-2">
          <button
            className="p-2 border border-outline-variant rounded-lg hover:bg-surface-container-high disabled:opacity-50 transition-colors"
            disabled
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="px-4 py-2 bg-secondary text-on-secondary rounded-lg font-label-md text-label-md">
            1
          </button>
          <button className="px-4 py-2 border border-outline-variant rounded-lg hover:bg-surface-container-high font-label-md text-label-md transition-colors">
            2
          </button>
          <button className="px-4 py-2 border border-outline-variant rounded-lg hover:bg-surface-container-high font-label-md text-label-md transition-colors">
            3
          </button>
          <button className="p-2 border border-outline-variant rounded-lg hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
