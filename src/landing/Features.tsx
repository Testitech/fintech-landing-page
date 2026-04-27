import {
  BoltIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";

type Feature = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  className?: string;
};

export default function Features() {
  const features: Feature[] = [
    {
      icon: BoltIcon,
      title: "Instant Transfers",
      description:
        "Send and receive money in seconds with zero delays. Your transactions happen in real-time.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Bank-level Security",
      description:
        "Your funds and data are protected with advanced encryption and fraud detection systems.",
    },
    {
      icon: ChartBarIcon,
      title: "Smart Insights",
      description:
        "Track your spending, analyze patterns, and make better financial decisions effortlessly.",
    },
    {
      icon: ArrowDownTrayIcon,
      title: "Easy Withdrawals",
      description:
        "Access your money anytime with smooth and fast withdrawals to your bank account.",
    },
    // 2
    {
      icon: ArrowDownTrayIcon,
      title: "Easy Withdrawals",
      description:
        "Access your money anytime with smooth and fast withdrawals to your bank account.",
      className: "md:col-span-2",
    },
  ];

  return (
    <section id="features" className="bg-[#0B0F19] py-24 px-4 md:px-6 flex items-center justify-center">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center">
          <span className="text-xs uppercase tracking-widest text-cyan-400 bg-cyan-400/10 px-4 py-1 rounded-full border border-cyan-400/20">
            Features
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Everything you need to <br />{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-cyan-400">
              {" "}
              manage your money
            </span>
          </h2>

          <br />

          <p className="text-white/70 text-base md:text-lg">
            Built for speed, security, and simplicity. Take full control of your
            finances without stress.
          </p>
        </div>

        <br />
        <br />

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className={`relative rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-400/30 transition-all duration-300 p-8 flex flex-col gap-6 ${feature.className}`}
              >
                {/* Icon */}
                <div className="flex items-center justify-center">
                  <div className="w-20 h-20 bg-indigo-500/10 rounded-2xl flex items-center justify-center">
                    <Icon className="w-10 h-10 text-indigo-400" />
                  </div>
                </div>

                {/* Text */}
                <div className="text-center space-y-3">
                  <h3 className="text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
