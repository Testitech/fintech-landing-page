export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create your account",
      desc: "Sign up in minutes with your basic details and get started instantly.",
    },
    {
      number: "02",
      title: "Fund your wallet",
      desc: "Securely add money using your bank or preferred payment method.",
    },
    {
      number: "03",
      title: "Send, save & track",
      desc: "Transfer money, manage your finances, and track everything in real-time.",
    },
  ];

  return (
    <section className="py-24 px-4 md:px-6 bg-[#0B0F19] flex items-center justify-center">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1 rounded-full border border-cyan-400/20">
            How It Works
          </span>

          <br />
          <br />

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Get started in 3 simple steps
          </h2>
        </div>

        <br />
        <br />

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative flex flex-col items-center text-center gap-4"
            >
              {/* Connector line */}
              {index !== steps.length - 1 && (
                <div className="hidden md:block absolute top-8 right-[-50%] w-full h-[1px] bg-white/10"></div>
              )}

              {/* Number */}
              <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-400/20 flex items-center justify-center">
                <span className="text-indigo-400 font-bold text-lg">
                  {step.number}
                </span>
              </div>

              {/* Text */}
              <h3 className="text-lg font-semibold text-white">{step.title}</h3>

              <p className="text-white/70 text-sm leading-relaxed max-w-xs">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
