import Image from "next/image";
import { DEFAULTS } from "@/lib/config";

interface TopProduct {
  name: string;
  image: string;
  sold: number;
  progress: number;
  color: string;
}

const products: TopProduct[] = [
  {
    name: "Custom IoT Kit",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA6lFd4n5vXwm9r1f6kooUvnhhYa8l6xHtMPjHF-anovCaeIed1RQm91VPMVAbvi7RSoKlj-nr8Z3OdBwTEqqQLyDgfCCj1YtvSMk80gek-PZUbBLKAl8biLztsnAHl_4-Cw-bDiXGo5LScTLsN3hrXEzD_GoCDLp-LKko7fVzzodMISryjf5-wOdGk6vDNmr9V2sIYj5tZLr30aERW6seaAxz2w3jX3aeoRIa7AAaNobkTxQgoZEohLpDB1Wl0hIhABnMkt6Rx04Y",
    sold: 142,
    progress: 85,
    color: "bg-secondary",
  },
  {
    name: "Meja Lab Vokasi",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCF24mYbmB0RAlTiZlNVyQWZlsU-eR6Th3c3pJC3DBu3C563k3xvrRTnG-fXK6YHUxXWvr73z6DFc3PSz3A8vJ4rcaxr5FgrWF6XkiGET_GX6cwPA1RwV-LWhFhqf_zEB1KI7APDJ3LPco4w9MZ0YMeFWjNB1e7gtUnBU9d4r4GHtP5dNgmdUOnrlPlVIHto1HeRt5_4UZtljuRBuWBohzS9VcGJDxlcZt85X6XBgVZyTu0BA2ysNuJNzeueVJCWNzcUdy54QDyyp0",
    sold: 98,
    progress: 60,
    color: "bg-primary",
  },
];

export default function TopProducts() {
  return (
    <div className="bg-white p-stack-lg rounded-xl border border-outline-variant/50 shadow-sm">
      <h4 className="font-headline-md text-label-md uppercase text-on-surface-variant tracking-widest mb-6">
        Produk Terlaris
      </h4>
      <div className="space-y-4">
        {products.map((product) => {
          const progressPercentage = Math.min(Math.max(product.progress, 0), 100);
          return (
            <div key={product.name} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center overflow-hidden relative flex-shrink-0">
                <Image
                  src={product.image}
                  alt={`Produk: ${product.name}`}
                  fill
                  sizes="48px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-body-md text-primary line-clamp-1">
                  {product.name}
                </p>
                <div 
                  className="w-full h-1.5 bg-surface-container-high rounded-full mt-1"
                  role="progressbar"
                  aria-valuenow={progressPercentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${product.name} - ${progressPercentage}% penjualan`}
                >
                  <div
                    className={`h-full ${product.color} rounded-full transition-all duration-500`}
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>
              <span className="text-caption font-bold text-on-surface-variant whitespace-nowrap">
                {product.sold.toLocaleString('id-ID')} Pcs
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
