import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-secondary-container to-white flex items-center justify-center text-primary font-extrabold text-xl shadow-md">
                T
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                TEFA<span className="text-secondary-container">Connect</span>
              </span>
            </div>
            <p className="text-on-primary/80 text-caption leading-relaxed">
              Empowering Vocational Excellence. Menghubungkan potensi SMK dengan pasar industri melalui ekosistem digital yang terintegrasi.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-primary transition-all"
              >
                <span className="material-symbols-outlined text-lg">public</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-primary transition-all"
              >
                <span className="material-symbols-outlined text-lg">share</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-on-primary/70 text-caption">
              <li><Link href="/tentang-kami" className="hover:text-secondary-container transition-colors">Tentang Kami</Link></li>
              <li><Link href="#" className="hover:text-secondary-container transition-colors">Kemitraan</Link></li>
              <li><Link href="#" className="hover:text-secondary-container transition-colors">Syarat & Ketentuan</Link></li>
              <li><Link href="/kontak" className="hover:text-secondary-container transition-colors">Hubungi Kami</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold mb-6">Kategori</h4>
            <ul className="space-y-4 text-on-primary/70 text-caption">
              <li><Link href="/marketplace" className="hover:text-secondary-container transition-colors">Marketplace Produk</Link></li>
              <li><Link href="/training" className="hover:text-secondary-container transition-colors">Digital Training</Link></li>
              <li><Link href="/konsultasi" className="hover:text-secondary-container transition-colors">Konsultasi TEFA</Link></li>
              <li><Link href="/solusi" className="hover:text-secondary-container transition-colors">Solusi OSI</Link></li>
              <li><Link href="/pendampingan" className="hover:text-secondary-container transition-colors">Pendampingan Industri</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <Link href="/kontak" className="font-bold mb-6 block hover:text-secondary-container transition-colors"><h4>Kontak Kami</h4></Link>
            <ul className="space-y-4 text-on-primary/70 text-caption">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary-container">location_on</span>
                <span>Jl. Teknologi Industri No. 45, Jakarta Selatan</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary-container">mail</span>
                <span>info@tefaconnect.id</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary-container">call</span>
                <span>+62 21 555 1234</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-caption text-on-primary/60">
          <p>© 2024 TEFA Connect by OSI. Empowering Vocational Excellence.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}