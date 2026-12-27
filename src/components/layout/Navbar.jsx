import { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "/logo.png";
import { agendarPath } from "../../lib/whatsapp";

const AGENDAR = agendarPath();

const defaultLinks = [
  { title: "Nossos Serviços", path: "#servicos" },
  { title: "Sobre a Casa", path: "#HistoriaETradicao" },
  { title: "Dia da Noiva", path: "/noivas" },
];

function NavItem({ item, className, onClick }) {
  if (item.path.startsWith("#")) {
    return (
      <ScrollLink
        to={item.path.substring(1)}
        href={item.path}
        smooth
        offset={-72}
        duration={500}
        className={className}
        onClick={onClick}
      >
        {item.title}
      </ScrollLink>
    );
  }
  return (
    <Link to={item.path} className={className} onClick={onClick}>
      {item.title}
    </Link>
  );
}

const Header = ({ links = defaultLinks }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = scrolled && !menuOpen;
  const linkClass = `group relative py-1 text-[15px] tracking-wide transition-colors duration-300 ${
    solid ? "text-[#5b3e36] hover:text-[#8d6e63]" : "text-white hover:text-white/80"
  }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        solid ? "bg-[#f5f0e1]/90 shadow-sm backdrop-blur-md" : "bg-gradient-to-b from-black/50 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-5">
        <Link to="/" aria-label="Casa L'Ellit, página inicial" className="relative z-20">
          <img
            src={logo}
            alt="Casa L'Ellit"
            className="h-9 sm:h-11 w-auto transition-[filter] duration-300"
            style={{ filter: solid ? "none" : "invert(1) brightness(2)" }}
          />
        </Link>

        <nav aria-label="Principal" className="hidden lg:flex items-center gap-8">
          {links.map((item) => (
            <NavItem key={item.path} item={item} className={`${linkClass} nav-underline`} />
          ))}
          <Link
            to={AGENDAR}
            className={`rounded-full border px-5 py-2 text-sm uppercase tracking-wider transition-colors duration-300 ${
              solid
                ? "border-[#8d6e63] text-[#8d6e63] hover:bg-[#8d6e63] hover:text-white"
                : "border-white/80 text-white hover:bg-white hover:text-[#a86d60]"
            }`}
          >
            Agendar
          </Link>
        </nav>

        <button
          type="button"
          className={`lg:hidden relative z-20 p-2 text-2xl ${solid ? "text-[#5b3e36]" : "text-white"}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-10 flex flex-col items-center justify-center gap-8 bg-[#1c1c1c]/95 backdrop-blur-sm">
          {links.map((item) => (
            <NavItem
              key={item.path}
              item={item}
              className="font-heading text-3xl text-white hover:text-[#c1a192] transition-colors"
              onClick={() => setMenuOpen(false)}
            />
          ))}
          <Link
            to={AGENDAR}
            onClick={() => setMenuOpen(false)}
            className="mt-4 rounded-full border border-white/80 px-8 py-3 uppercase tracking-wider text-white hover:bg-white hover:text-[#a86d60] transition-colors"
          >
            Agendar meu horário
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
