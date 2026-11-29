import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Solutions", "#solutions"],
    ["Our Process", "#process"],
    ["Contact", "#contact"],
    ["Batteries", "#batteries"],
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-green-900/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <a href="#home" className="flex items-center gap-2">
          <div className="w-11 h-11 rounded-xl bg-[#073B2A] flex items-center justify-center">
            <Zap size={25} className="text-lime-400 fill-lime-400" />
          </div>

          <div>
            <h1 className="text-2xl font-black tracking-tight text-[#073B2A]">
              ReShuddh
            </h1>
            <p className="text-[9px] tracking-[3px] font-semibold text-green-700">
              ENTERPRISES
            </p>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-9">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-sm font-semibold text-gray-700 hover:text-green-600 transition"
            >
              {name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden lg:block bg-[#073B2A] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-green-700 transition"
        >
          Partner With Us ↗
        </a>

        <button
          className="lg:hidden text-[#073B2A]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="lg:hidden bg-white border-t px-6 py-5"
        >
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setOpen(false)}
              className="block py-3 font-semibold text-gray-700"
            >
              {name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block mt-3 bg-[#073B2A] text-white text-center py-3 rounded-xl"
          >
            Partner With Us
          </a>
        </motion.div>
      )}
    </nav>
  );
}