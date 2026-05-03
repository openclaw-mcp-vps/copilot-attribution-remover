export default function Home() {
  const faqs = [
    {
      q: "Will this rewrite my entire git history?",
      a: "Only commits containing the Copilot attribution line are modified. All other commits remain untouched. We use git filter-branch or the faster git-filter-repo under the hood."
    },
    {
      q: "Is it safe to use on shared/public repositories?",
      a: "Yes, but rewriting shared history requires a force-push. We provide a checklist and team coordination guide so everyone on your team can re-sync cleanly."
    },
    {
      q: "What if I only want to clean specific branches or date ranges?",
      a: "The tool supports filtering by branch, date range, author, and commit message pattern — giving you precise control over exactly which commits are processed."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Developer Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Remove Copilot Attribution<br />
          <span className="text-[#58a6ff]">From Your Git Commits</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Automatically scan and strip <code className="bg-[#161b22] text-[#f0883e] px-1.5 py-0.5 rounded text-sm">Co-Authored-by: GitHub Copilot</code> lines from your commit history — in bulk, on a schedule, or via downloadable scripts.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#238636] hover:bg-[#2ea043] text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-150 text-base"
        >
          Get Access — $5/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. Instant access after payment.</p>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <div className="border border-[#30363d] rounded-xl bg-[#161b22] p-8 max-w-sm mx-auto text-center">
          <h2 className="text-white text-xl font-bold mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to keep your history clean</p>
          <div className="text-5xl font-extrabold text-white mb-1">$5</div>
          <div className="text-[#8b949e] text-sm mb-8">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited repositories",
              "Bulk commit processing",
              "Downloadable shell scripts",
              "Branch & date range filters",
              "Automated scheduled scans",
              "Team coordination guide"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-[#c9d1d9]">
                <span className="text-[#3fb950] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#238636] hover:bg-[#2ea043] text-white font-semibold py-3 rounded-lg transition-colors duration-150"
          >
            Start for $5/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-white text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg bg-[#161b22] p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs mt-20">
        &copy; {new Date().getFullYear()} Copilot Attribution Remover. All rights reserved.
      </footer>
    </main>
  );
}
