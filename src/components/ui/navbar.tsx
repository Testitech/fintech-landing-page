export default function Navbar() {
  return (
    <nav className="bg-[#6a34a6] px-6 lg:px-12 py-4 flex items-center justify-between rounded-b-md">
      {/* Logo */}
      <span className="text-2xl font-bold text-white">FastPay</span>

      {/* Nav Links */}
      <ul className="hidden md:flex items-center gap-x-10 text-indigo-100">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">Features</a>
        </li>
        <li>
          <a href="#">Pricing</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
      </ul>

      {/* CTA */}
      <div className="flex items-center gap-3">
        <a href="/" className="text-indigo-100 hover:text-white transition">
          Sign in
        </a>

        <a
          href="/"
          className="bg-[#22D3EE] text-black px-5 py-2 rounded-full font-semibold hover:opacity-90 transition"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}
