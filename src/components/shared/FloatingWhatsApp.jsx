import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { agendarPath } from "../../lib/whatsapp";
import { FaWhatsapp } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { isOpenNow } from "../../lib/hours";

// Suggested first option for the section the visitor is looking at
const CONTEXT = {
  servicos: { label: "Agendar um serviço", text: "Olá! Vim pelo site e gostaria de agendar um serviço." },
  "tabela-servicos": { label: "Saber valores dos serviços", text: "Olá! Vim pelo site e gostaria de saber os valores dos serviços." },
  "dia-da-noiva": { label: "Reservar meu dia de noiva", text: "Olá! Vim pelo site e gostaria de reservar meu dia de noiva." },
  noivasgaleria: { label: "Orçamento para noiva", text: "Olá! Vim pelo site e gostaria de um orçamento para noiva." },
  espaco: { label: "Como chegar à Casa", text: "Olá! Vim pelo site e gostaria de saber como chegar à Casa L'Ellit." },
};

const BASE = [
  { label: "Agendar um horário", text: "Olá! Vim pelo site e gostaria de agendar um horário." },
  { label: "Tirar uma dúvida", text: "Olá! Vim pelo site e estou com uma dúvida sobre os serviços." },
  { label: "Promoções do mês", text: "Olá! Vim pelo site e gostaria de saber se há promoções ativas." },
];

const WhatsAppButton = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [section, setSection] = useState(null);
  const rootRef = useRef(null);
  const open = isOpenNow();

  // Track which known section is on screen
  useEffect(() => {
    const els = Object.keys(CONTEXT)
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!els.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)),
      { rootMargin: "-40% 0px -40% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // One gentle invitation per visit, after the visitor has scrolled a bit
  useEffect(() => {
    if (sessionStorage.getItem("wa-teaser")) return undefined;
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.8) {
        setTeaser(true);
        sessionStorage.setItem("wa-teaser", "1");
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape or a click outside
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    const onClick = (e) => rootRef.current && !rootRef.current.contains(e.target) && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [isOpen]);

  const fallback = pathname.startsWith("/noivas") ? CONTEXT["dia-da-noiva"] : null;
  const suggested = CONTEXT[section] || fallback;
  const options = suggested ? [suggested, ...BASE.filter((o) => o.label !== suggested.label)] : BASE;

  const toggle = () => {
    setTeaser(false);
    setIsOpen((v) => !v);
  };

  return (
    <div ref={rootRef} className="fixed bottom-5 right-5 z-[90] flex flex-col items-end sm:bottom-8 sm:right-8">
      {isOpen && (
        <div
          id="wa-panel"
          role="dialog"
          aria-label="Falar com a Casa L'Ellit pelo WhatsApp"
          className="wa-pop mb-4 w-[min(320px,calc(100vw-2.5rem))] overflow-hidden rounded-2xl bg-[#fbf7f1] shadow-[0_12px_40px_rgba(58,46,34,0.16)] ring-1 ring-[#5b3e36]/10"
        >
          <div className="flex items-center gap-3 bg-[#f3ece3] px-5 py-4 text-[#3a2e22] border-b border-[#5b3e36]/10">
            <img src="/logo.webp" alt="" className="h-10 w-10 rounded-full bg-white object-contain p-1 ring-1 ring-[#5b3e36]/10" />
            <div className="min-w-0">
              <p className="font-heading text-lg leading-tight">Casa L&apos;Ellit</p>
              <p className="flex items-center gap-1.5 text-xs text-[#5b3e36]/70">
                <span className={`h-2 w-2 rounded-full ${open ? "bg-[#7fb08a]" : "bg-[#5b3e36]/30"}`} />
                {open ? "Aberto agora, respondemos em breve" : "Fechado agora, respondemos ao abrir"}
              </p>
            </div>
          </div>
          <div className="space-y-2 p-4">
            <p className="pb-1 text-sm text-[#6b5a50]">Como podemos ajudar?</p>
            {options.map((option, index) => (
              <Link
                key={option.label}
                to={agendarPath(option.text)}
                onClick={() => setIsOpen(false)}
                className={`flex min-h-[48px] items-center justify-between gap-3 rounded-full px-5 text-[13px] tracking-wide transition-colors duration-200 ${
                  index === 0 && suggested
                    ? "bg-[#5b3e36]/90 text-white hover:bg-[#5b3e36]"
                    : "bg-white text-[#3a2e22] ring-1 ring-[#5b3e36]/10 hover:ring-[#5b3e36]/40"
                }`}
              >
                {option.label}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {teaser && !isOpen && (
        <div className="wa-pop mb-3 flex items-center gap-2 rounded-full bg-[#fbf7f1]/95 py-1.5 pl-4 pr-1.5 text-[13px] text-[#5b3e36] shadow-[0_6px_24px_rgba(58,46,34,0.14)] ring-1 ring-[#5b3e36]/10 backdrop-blur">
          <button type="button" onClick={toggle} className="text-left">
            {suggested ? suggested.label : "Quer agendar? Fale com a gente"}
          </button>
          <button
            type="button"
            onClick={() => setTeaser(false)}
            aria-label="Fechar aviso"
            className="flex h-7 w-7 items-center justify-center rounded-full text-[#5b3e36]/60 hover:bg-[#f3ece3]"
          >
            <IoClose aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls="wa-panel"
        aria-label={isOpen ? "Fechar opções do WhatsApp" : "Falar pelo WhatsApp"}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#fbf7f1]/95 text-[#5b3e36] shadow-[0_6px_24px_rgba(58,46,34,0.18)] ring-1 ring-[#5b3e36]/15 backdrop-blur transition-all duration-300 hover:bg-[#5b3e36] hover:text-white focus-visible:outline-offset-4 sm:h-14 sm:w-14"
      >
        {!isOpen && <span className="wa-ring absolute inset-0 rounded-full ring-1 ring-[#5b3e36]/30" aria-hidden="true" />}
        {isOpen ? <IoClose className="relative text-2xl" /> : <FaWhatsapp className="relative text-2xl sm:text-[26px]" />}
      </button>
    </div>
  );
};

export default WhatsAppButton;
