export default function CTA() {
  return (
    <section id="pricing" className="py-24 px-4 md:px-6 bg-[#0B0F19] flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto">
        <div className="relative bg-[#1D164D]/60 border border-indigo-400/20 rounded-3xl p-10 md:p-16 overflow-hidden">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-72 h-40 bg-indigo-500/25 blur-3xl rounded-full pointer-events-none" />

          <div className="absolute top-0 left-1/4 right-1/4 h-px bg-linear-to-r from-transparent via-indigo-400/50 to-transparent pointer-events-none" />

          <div className="relative flex flex-col items-center gap-6 text-center">
            <span className="text-xs uppercase tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1.5 rounded-full border border-cyan-400/20">
              Start today — it&apos;s free
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight max-w-2xl">
              Take control of your finances today
            </h2>

            <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-md">
              Join thousands of users already sending, saving, and managing
              their money smarter.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button className="cursor-pointer w-full sm:w-auto px-8 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold transition-colors duration-200">
                Get Started Free
              </button>
              <button className="cursor-pointer w-full sm:w-auto px-8 py-3 rounded-xl border border-white/10 text-white/80 hover:bg-white/5 hover:border-white/20 text-sm font-semibold transition-all duration-200">
                See How It Works
              </button>
            </div>

            {/* Trust line */}
            <p className="text-white/30 text-xs pt-2 tracking-wide">
              No credit card required &nbsp;·&nbsp; Cancel anytime &nbsp;·&nbsp;
              256-bit encrypted
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
