export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Advanced Obfuscation
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Undetectable VPN for<br />
          <span className="text-[#58a6ff]">Government-Blocked Regions</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          StealthVPN uses domain fronting and protocol mimicry to make your traffic look like normal HTTPS — invisible to deep packet inspection.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get StealthVPN — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Works in China, Iran, Russia, UAE &amp; more. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {[
          { title: "Domain Fronting", desc: "Routes traffic through trusted CDNs to evade blocks" },
          { title: "Protocol Mimicry", desc: "Disguises VPN traffic as standard HTTPS/TLS" },
          { title: "No-Log Policy", desc: "Zero activity logs, audited annually" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">StealthVPN Pro</p>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <p className="text-[#8b949e] text-sm mb-6">per month, billed monthly</p>
          <ul className="text-left space-y-2 mb-8 text-sm">
            {[
              "Obfuscated servers in 30+ countries",
              "Domain fronting via major CDNs",
              "Protocol mimicry (HTTPS/WebSocket)",
              "Up to 5 simultaneous devices",
              "24/7 priority support",
              "30-day money-back guarantee"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does StealthVPN bypass government blocks?",
              a: "We use obfuscation techniques including domain fronting (routing through CDN infrastructure) and protocol mimicry that makes VPN traffic indistinguishable from regular HTTPS traffic, defeating deep packet inspection (DPI) systems."
            },
            {
              q: "Which countries is it designed for?",
              a: "StealthVPN is optimized for high-censorship environments including China (Great Firewall), Iran, Russia, UAE, and other regions with active VPN blocking. Server locations are chosen to maximize reachability."
            },
            {
              q: "What clients and platforms are supported?",
              a: "After subscribing you receive configuration guides for Shadowsocks, V2Ray, and Xray clients on Windows, macOS, iOS, and Android — all supporting the obfuscation protocols needed to stay undetected."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} StealthVPN. For lawful privacy use only.
      </footer>
    </main>
  );
}
