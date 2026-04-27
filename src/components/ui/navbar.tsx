export default function Navbar() {
  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="bg-[#1D164D]/80 backdrop-blur-md border-b border-white/5 px-6 lg:px-12 py-4 flex items-center justify-between sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
            fill="#6366F1"
            fillOpacity="0.2"
            stroke="#6366F1"
            strokeWidth="1.2"
          />
          <path
            d="M16 8L22 12V20L16 24L10 20V12L16 8Z"
            fill="#22D3EE"
            fillOpacity="0.25"
            stroke="#22D3EE"
            strokeWidth="1"
          />
          <circle cx="16" cy="16" r="3" fill="#22D3EE" />
        </svg>
        <span className="text-xl font-bold text-white tracking-tight">
          Vaultly
        </span>
      </div>

      {/* Nav Links */}
      <ul className="hidden md:flex items-center gap-x-8 text-sm text-white/60">
        <li>
          <a
            href="#home"
            onClick={(e) => handleScroll(e, "home")}
            className="hover:text-white transition-colors duration-150"
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#features"
            onClick={(e) => handleScroll(e, "features")}
            className="hover:text-white transition-colors duration-150"
          >
            Features
          </a>
        </li>
        <li>
          <a
            href="#pricing"
            onClick={(e) => handleScroll(e, "pricing")}
            className="hover:text-white transition-colors duration-150"
          >
            Pricing
          </a>
        </li>
        <li>
          <a
            href="#about"
            onClick={(e) => handleScroll(e, "about")}
            className="hover:text-white transition-colors duration-150"
          >
            About
          </a>
        </li>
      </ul>

      {/* CTA */}
      <div className="flex items-center gap-4">
        <a
          href="/"
          className="hidden sm:block text-sm text-white/60 hover:text-white transition-colors duration-150"
        >
          Sign in
        </a>
        <a
          href="#pricing"
          onClick={(e)=>handleScroll(e,"pricing")}
          className="bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors duration-200"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}
