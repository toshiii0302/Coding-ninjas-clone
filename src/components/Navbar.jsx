import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-[#111111] border-b border-[#222222] sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-10">
        <div className="h-20 flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            coding<span className="text-orange-500">ninjas</span>
          </h1>

          <div className="hidden md:flex items-center gap-10">
            <Link to="/" className="hover:text-orange-500">
              Home
            </Link>

            <Link to="/about" className="hover:text-orange-500">
              About
            </Link>

            <Link to="/contact" className="hover:text-orange-500">
              Contact
            </Link>
          </div>

          <button className="bg-orange-500 px-8 py-3 rounded-xl text-lg font-medium hover:bg-orange-600 transition">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
