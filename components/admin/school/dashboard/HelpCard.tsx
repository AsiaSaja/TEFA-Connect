import Link from "next/link";

export default function HelpCard() {
  return (
    <div className="bg-primary p-stack-lg rounded-xl text-white relative overflow-hidden">
      <div className="relative z-10">
        <h4 className="font-headline-md mb-2">Butuh Bantuan?</h4>
        <p className="text-caption text-primary-fixed-dim mb-4 leading-relaxed">
          Konsultasikan pengembangan TEFA SMK Anda dengan tim ahli industri kami.
        </p>
        <Link
          href="/school/konsultasi"
          className="inline-flex items-center gap-2 bg-white text-primary px-4 py-2 rounded-lg font-bold text-caption hover:shadow-md transition-all active:scale-95"
        >
          Hubungi Konsultan
          <span className="material-symbols-outlined text-sm">
            arrow_forward
          </span>
        </Link>
      </div>
      {/* Decorative Icon */}
      <div className="absolute -right-4 -bottom-4 opacity-10">
        <span className="material-symbols-outlined text-8xl">
          support_agent
        </span>
      </div>
    </div>
  );
}
