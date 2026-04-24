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
      desc: "No complexity. Just a clean experience that anyone can use بسهولة.",
    },
  ];

  return (
    <section className="py-24 px-4 md:px-6 bg-[#0B0F19] flex items-center justify-center">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1 rounded-full border border-cyan-400/20">
            Why Choose Us
          </span>

          <br />
          <br />

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            A smarter way to manage your money
          </h2>

          <p className="text-white/70 text-base md:text-lg">
            We’re not just another fintech app. We’re built to make your
            financial life easier, faster, and more secure.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          {points.map((point, index) => (
            <div
              key={index}
              className="flex gap-4 items-start bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-indigo-400/30 transition"
            >
              {/* indicator */}
              <div className="w-3 h-3 mt-2 rounded-full bg-indigo-400"></div>

              <div className="space-y-2">
                <h3 className="text-white font-semibold text-lg">
                  {point.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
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
