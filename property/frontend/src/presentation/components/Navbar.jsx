import { useState } from "react";
import {
  Menu,
  X,
  Search,
  UserRound,
  Plus,
} from "lucide-react";
import { useNavigate } from "react-router";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = useNavigate();


  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Logo */}
        <button
          onClick={() => navigation("/")}
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black font-bold text-white">
            P
          </div>

          <span className="text-xl font-bold tracking-tight text-gray-900">
            Proper<span className="text-gray-400">ty</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">

          <button
            onClick={() => navigation("/")}
            className="text-sm font-medium text-gray-600 transition hover:text-black"
          >
            Home
          </button>

          <button
            onClick={() => navigation("/properties")}
            className="text-sm font-medium text-gray-600 transition hover:text-black"
          >
            Properties
          </button>

          <button
            onClick={() => navigation("/agents")}
            className="text-sm font-medium text-gray-600 transition hover:text-black"
          >
            Agents
          </button>

          <button
            onClick={() => navigation("/about")}
            className="text-sm font-medium text-gray-600 transition hover:text-black"
          >
            About
          </button>

        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">

          {/* Search */}
          <button
            onClick={() => navigation("/search")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-black hover:text-black"
            aria-label="Search"
          >
            <Search size={18} />
          </button>

          {/* Login */}
          <button
            onClick={() => navigation("/login")}
            className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            <UserRound size={17} />
            Login
          </button>

          {/* List Property */}
          <button
            onClick={() => navigation("/listingproperties")}
            className="flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:scale-[1.02] hover:bg-gray-800"
          >
            <Plus size={17} />
            List Property
          </button>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-black/5 bg-white transition-all duration-300 md:hidden ${
          isOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-2 px-5 py-5">

          {/* Home */}
          <button
            onClick={() => navigation("/")}
            className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-black"
          >
            Home
          </button>

          {/* Properties */}
          <button
            onClick={() => navigation("/properties")}
            className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-black"
          >
            Properties
          </button>

          {/* Agents */}
          <button
            onClick={() => navigation("/agents")}
            className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-black"
          >
            Agents
          </button>

          {/* About */}
          <button
            onClick={() => navigation("/about")}
            className="block w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-black"
          >
            About
          </button>

          {/* Mobile Actions */}
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">

            <button
              onClick={() => navigation("/login")}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-sm font-medium"
            >
              <UserRound size={17} />
              Login
            </button>

            <button
              onClick={() => navigation("/list-property")}
              className="flex items-center justify-center gap-2 rounded-xl bg-black py-3 text-sm font-medium text-white"
            >
              <Plus size={17} />
              List Property
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;