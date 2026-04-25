import mockUp from "../assets/img/01.jpg";

export default function Hero() {
  return (
    <header className="flex flex-col lg:flex-row items-center justify-between w-full py-24 px-6 lg:px-16 gap-12">
      <div className="w-full lg:w-1/2 space-y-6">
        {/* Badge */}
        <span className="inline-block bg-[#22D3EE]/10 text-[#22D3EE] px-4 py-1 rounded-full text-sm font-medium ring ring-[#243c41]">
          Send Money Smarter. Faster. Safer.
        </span>

        {/* Main Heading */}
        <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
          Take Full Control of Your Finances with Speed & Security
        </h1>

        {/* Description */}
        <p className="text-lg text-indigo-200 max-w-lg">
          A modern financial platform designed to simplify payments, savings,
          and everyday transactions.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4 pt-4">
          <a
            href="/"
            className="cursor-pointer w-full sm:w-auto px-8 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold transition-colors duration-200"
          >
            Get Started
          </a>

          <a
            href="/"
            className="cursor-pointer w-full sm:w-auto px-8 py-3 rounded-xl border border-white/10 text-white/80 hover:bg-white/5 hover:border-white/20 text-sm font-semibold transition-all duration-200"
          >
            Learn More &rarr;
          </a>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="w-full lg:w-1/2 relative">
        <div className="-inset-1 absolute bg-[#6c32a6] blur"></div>
        <img
          className="rounded-xl w-full object-cover relative drop-shadow-2xl"
          src={mockUp}
          alt="App preview"
        />
      </div>
    </header>
  );
}
