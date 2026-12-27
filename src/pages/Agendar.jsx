import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { MAX_MESSAGE, cleanMessage, whatsappUrl } from "../lib/whatsapp";
import { isOpenNow } from "../lib/hours";
import { usePageMeta } from "../lib/usePageMeta";

const DELAY = 6000;

const Agendar = () => {
  const [params] = useSearchParams();
  const initial = useMemo(() => cleanMessage(params.get("mensagem")), [params]);
  const [message, setMessage] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [stopped, setStopped] = useState(false);
  const url = whatsappUrl(cleanMessage(message));
  const open = isOpenNow();
  const [left, setLeft] = useState(DELAY / 1000);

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
    const tick = setInterval(() => setLeft((n) => Math.max(n - 1, 1)), 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(tick);
    };
  }, [url, stopped]);

  const editMessage = () => {
    setStopped(true);
    setEditing(true);
  };

  return (
    <main className="grid min-h-[100svh] grid-cols-1 bg-[#f5efe6] lg:grid-cols-2">
      {/* Foto do espaço, no lugar de um vídeo */}
      <aside className="relative h-[38svh] overflow-hidden bg-[#2e241d] lg:h-auto">
        <img
          src="/CasaLelit/ambiente-piscina3-casa-lellit-campinas.webp"
          alt=""
          className="agendar-bg absolute inset-0 h-full w-full object-cover object-[60%_55%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2e241d]/50 via-transparent to-[#2e241d]/50" />
        <Link to="/casalellit" className="absolute left-6 top-6 text-[#f5efe6] sm:left-12 sm:top-14" aria-label="Voltar ao site da Casa L'Ellit">
          <span className="block text-[11px] uppercase tracking-[0.5em] opacity-80">Casa</span>
          <span className="block font-heading text-3xl uppercase tracking-[0.25em] sm:text-4xl">L&rsquo;Ellit</span>
        </Link>
        <p className="absolute bottom-6 left-6 hidden items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-[#f5efe6]/80 sm:left-12 sm:bottom-14 sm:flex">
          <span className="h-px w-10 bg-current" aria-hidden="true" />
          Salão de beleza e noivas · Campinas
        </p>
      </aside>

      <section className="flex items-center px-6 py-10 sm:px-12 lg:px-16 xl:px-24">
        <div className="mx-auto w-full max-w-md">
          <div style={{ animationDelay: "150ms" }} className="agendar-rise flex flex-col gap-1 border-b border-[#3a2e22]/15 pb-5 text-xs leading-relaxed text-[#6b5a50] sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <p className="flex items-start gap-2 !text-xs">
              <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${open ? "bg-[#4caf72]" : "bg-[#6b5a50]/50"}`} />
              {open ? "Atendimento aberto agora · Respondemos em poucos minutos" : "Atendimento fechado agora · Respondemos assim que abrirmos"}
            </p>
            <p className="shrink-0 pl-3.5 !text-xs sm:pl-0">Ter a Sáb, 9h às 20h</p>
          </div>

          <h1 style={{ animationDelay: "270ms" }} className="agendar-rise section-title mt-8 !text-4xl sm:!text-5xl">
            {stopped ? "Tudo pronto para conversar" : "Abrindo o WhatsApp"}
          </h1>
          <p style={{ animationDelay: "390ms" }} className="agendar-rise section-lead mt-4">
            Sua mensagem já está preparada. Você pode enviá-la como está ou ajustá-la antes de prosseguir.
          </p>

          <div style={{ animationDelay: "510ms" }} className="agendar-rise mt-7 flex items-center justify-between text-xs">
            <label htmlFor="mensagem" className="uppercase tracking-[0.25em] text-[#6b5a50]">Mensagem</label>
            {!editing && (
              <button type="button" onClick={editMessage} className="text-[#3a2e22] underline-offset-4 hover:text-[#a86d60] hover:underline">
                Editar mensagem
              </button>
            )}
          </div>
          <textarea
            id="mensagem"
            value={message}
            readOnly={!editing}
            onFocus={editMessage}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={MAX_MESSAGE}
            rows={3}
            style={{ animationDelay: "510ms" }}
            className="agendar-rise mt-3 w-full resize-none rounded-md border border-[#3a2e22]/15 bg-[#ebe3d7] px-5 py-4 text-[15px] leading-relaxed text-[#3a2e22] outline-none transition focus:border-[#a86d60] focus:bg-[#f9f5ef]"
          />

          <div style={{ animationDelay: "630ms" }} className="agendar-rise mt-7">
            {!stopped && (
              <div className="mb-5 flex items-center gap-4" aria-hidden="true">
                <div className="relative h-px flex-1 overflow-hidden bg-[#3a2e22]/10">
                  <div className="agendar-progress absolute inset-0 bg-[#a86d60]" style={{ animationDuration: `${DELAY}ms` }} />
                </div>
                <span className="w-16 text-right font-heading text-lg italic text-[#a07f6e]">
                  em {left}s
                </span>
              </div>
            )}
            <p className="text-xs leading-relaxed text-[#6b5a50]">
              {stopped
                ? "Quando estiver pronta, toque no botão abaixo para abrir a conversa."
                : "Vamos abrir a conversa com calma. Se o WhatsApp não abrir sozinho, toque no botão abaixo."}
            </p>
          </div>

          <a href={url} style={{ animationDelay: "750ms" }} className="agendar-rise mt-5 flex h-14 w-full items-center justify-center gap-3 rounded-md bg-[#3a2e22] text-sm uppercase tracking-[0.2em] text-[#f5efe6] transition hover:bg-[#5b3e36]">
            <FaWhatsapp className="text-lg" aria-hidden="true" />
            Abrir no WhatsApp
          </a>
          <div style={{ animationDelay: "870ms" }} className="agendar-rise mt-5 flex items-center justify-center gap-6 text-sm text-[#6b5a50]">
            {!stopped && (
              <button type="button" onClick={() => setStopped(true)} className="underline-offset-4 hover:text-[#a86d60] hover:underline">
                Esperar
              </button>
            )}
            <Link to="/casalellit" className="text-[#6b5a50] underline-offset-4 hover:text-[#a86d60] hover:underline">
              Voltar ao site
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Agendar;
