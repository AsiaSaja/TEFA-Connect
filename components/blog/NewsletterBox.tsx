"use client";

import { useState } from "react";

export default function NewsletterBox() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate subscription
    setTimeout(() => {
      setSubscribed(true);
      setEmail("");
      setLoading(false);
      setTimeout(() => setSubscribed(false), 3000);
    }, 500);
  };

  return (
    <div className="bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-xl p-6 md:p-8 border border-secondary/30">
      <h3 className="text-lg font-bold text-primary mb-2 flex items-center gap-2">
        <span className="material-symbols-outlined text-secondary">mail</span>
        Newsletter
      </h3>
      <p className="text-sm text-on-surface-variant mb-4">
        Dapatkan update artikel terbaru setiap minggu langsung ke inbox Anda.
      </p>

      <form onSubmit={handleSubscribe} className="space-y-3">
        <input
          type="email"
          placeholder="Email Anda"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-3 py-2 bg-surface border border-outline rounded-lg text-on-surface placeholder:text-on-surface-variant text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 transition-all"
        />
        <button
          type="submit"
          disabled={loading || !email}
          className="w-full px-4 py-2 bg-secondary text-on-secondary rounded-lg font-semibold text-sm hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="material-symbols-outlined text-sm animate-spin">
                sync
              </span>
              Mengirim...
            </>
          ) : subscribed ? (
            <>
              <span className="material-symbols-outlined text-sm">check</span>
              Berhasil!
            </>
          ) : (
            "Berlangganan"
          )}
        </button>
      </form>

      <p className="text-xs text-on-surface-variant/70 mt-3">
        Kami tidak akan spam. Unsubscribe kapan saja.
      </p>
    </div>
  );
}
