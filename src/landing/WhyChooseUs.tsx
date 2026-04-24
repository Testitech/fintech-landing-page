export default function WhyChooseUs() {
  const points = [
    {
      title: "Built for speed",
      desc: "No delays, no waiting. Your transactions happen instantly, every time.",
    },
    {
      title: "Security you can trust",
      desc: "Advanced encryption and fraud protection keep your money safe 24/7.",
    },
    {
      title: "Simple and intuitive",
      desc: "No complexity. Just a clean experience that anyone can use with ease.",
    },
  ];

  return (
    <section className="py-24 px-4 md:px-6 bg-[#0B0F19] flex items-center justify-center">
      <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE */}
        <div className="flex flex-col gap-6">
          <span className="self-start text-xs uppercase tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1.5 rounded-full border border-cyan-400/20">
            Why Choose Us
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            A smarter way to manage your money
          </h2>

          <p className="text-white/60 text-base md:text-lg leading-relaxed">
            We&apos;re not just another fintech app. We&apos;re built to make
            your financial life easier, faster, and more secure.
          </p>

          <button className="self-start mt-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors duration-200">
            Get started free
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-4">
          {points.map((point, index) => (
            <div
              key={index}
              className="flex gap-5 items-start bg-[#1D164D]/40 border border-white/5 rounded-2xl p-6 hover:border-indigo-400/30 hover:bg-[#1D164D]/60 transition-all duration-200"
            >
              {/* Number indicator */}
              <div className="shrink-0 w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-400/20 flex items-center justify-center">
                <span className="text-indigo-400 text-xs font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="text-white font-semibold text-base">
                  {point.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {point.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
