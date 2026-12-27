import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { cleanMessage, whatsappUrl } from "../lib/whatsapp";
import { isOpenNow } from "../lib/hours";
import { usePageMeta } from "../lib/usePageMeta";

const DELAY = 2500;

const Agendar = () => {
  const [params] = useSearchParams();
  const message = useMemo(() => cleanMessage(params.get("mensagem")), [params]);
  const url = whatsappUrl(message);
  const open = isOpenNow();
  const [stopped, setStopped] = useState(false);

  usePageMeta({
    title: "Abrindo o WhatsApp | Casa L'Ellit",
    description: "Você está sendo levada ao WhatsApp da Casa L'Ellit para agendar seu horário.",
    path: "/agendar",
  });

  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);

  // replace() keeps this page out of history, so "back" returns to the site
  useEffect(() => {
    if (stopped) return undefined;
    const timer = setTimeout(() => window.location.replace(url), DELAY);
    return () => clearTimeout(timer);
  }, [url, stopped]);

  return (
    <main className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#2e241d] sm:items-center">
      {/* Foto em tela cheia com zoom lento, no lugar de um vídeo */}
      <img
        src="/SlideNoivas/slide1.webp"
        alt=""
        className="agendar-bg absolute inset-0 h-full w-full object-cover object-[55%_50%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2e241d] via-[#2e241d]/60 to-[#2e241d]/20 sm:bg-gradient-to-r sm:from-[#2e241d]/10 sm:via-[#2e241d]/30 sm:to-[#2e241d]/85" />

      <Link to="/casalellit" className="absolute left-6 top-6 z-10 sm:left-10 sm:top-8" aria-label="Voltar ao site">
        <img src="/logo.png" alt="Casa L'Ellit" className="h-10 w-auto brightness-0 invert" />
      </Link>

      <div className="relative z-10 w-full px-5 pb-10 sm:ml-auto sm:max-w-lg sm:px-10 sm:pb-0 lg:mr-[6vw]">
        <div className="agendar-card rounded-[2rem] bg-[#fbf7f1]/90 p-7 shadow-[0_30px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/40 backdrop-blur-xl sm:p-10">
          <div className="flex items-center gap-3">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#25d366] text-white">
              {!stopped && <span className="wa-ring absolute inset-0 rounded-full ring-2 ring-[#25d366]/60" aria-hidden="true" />}
              <FaWhatsapp className="relative text-2xl" aria-hidden="true" />
            </span>
            <div className="text-left">
              <span className="eyebrow !tracking-[0.25em]">Agendamento</span>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#6b5a50]">
                <span className={`h-2 w-2 rounded-full ${open ? "bg-[#4caf72]" : "bg-[#5b3e36]/30"}`} />
                {open ? "Aberto agora" : "Fechado agora"}
              </p>
            </div>
          </div>

          <h1 className="section-title mt-6 !text-4xl sm:!text-5xl">
            {stopped ? "Tudo pronto para conversar" : "Abrindo o WhatsApp"}
          </h1>
          <p className="section-lead mt-3">
            {open
              ? "Respondemos em poucos minutos. Sua mensagem já está escrita:"
              : "Deixe sua mensagem e respondemos assim que abrirmos:"}
          </p>

          {/* Prévia da mensagem que vai ser enviada */}
          <div className="mt-5 flex justify-end">
            <div className="max-w-[90%] rounded-2xl rounded-br-md bg-[#dcf8c6] px-4 py-3 text-left text-[15px] leading-relaxed text-[#1f2c24] shadow-sm">
              {message}
            </div>
          </div>

          {!stopped && (
            <div className="mt-7 h-1 overflow-hidden rounded-full bg-[#5b3e36]/10" aria-hidden="true">
              <div className="agendar-progress h-full bg-[#5b3e36]" style={{ animationDuration: `${DELAY}ms` }} />
            </div>
          )}

          <a href={url} className="btn-primary mt-7 w-full whitespace-nowrap">
            <FaWhatsapp className="text-lg" aria-hidden="true" />
            Abrir no WhatsApp
          </a>
          <div className="mt-5 flex items-center justify-center gap-6 text-sm text-[#6b5a50]">
            {!stopped && (
              <button type="button" onClick={() => setStopped(true)} className="underline-offset-4 hover:text-[#a86d60] hover:underline">
                Quero revisar
              </button>
            )}
            <Link to="/casalellit" className="text-[#6b5a50] underline-offset-4 hover:text-[#a86d60] hover:underline">
              Voltar ao site
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Agendar;
