import { Link } from "react-router-dom";
import { agendarPath } from "../../lib/whatsapp";
import { useState } from "react";


const TabelaDeServicos = () => {
  const [ativa, setAtiva] = useState("coloracao");
  const servicos = {
    coloracao: [
      "Reflexo", "Mechas", "Coloração raiz", "Henna", "Tratamento",
      "Proteção Plex", "Hidratação", "Reconstrução", "Realinhamento Capilar",
      "Mega Hair", "Mega Hair Fita", "Mega Hair Queratina",
    ],
    corte: [
      "Corte", "Corte masculino", "Lavado", "Secagem", "Produção",
    ],
    maquiagem: [
      "Maquiagem", "Escova", "Babyliss", "Penteado",
    ],
    nailDesign: [
      "Alongamento de Unhas", "Esmaltação em gel", "Manutenção de alongamento",
    ],
    peEMao: [
      "Manicure", "Pedicure", "Esmaltação", "Francesinha", "Reflexologia",
    ],
    cilios: [
      "Lash Lifting", "Extensão de Cílios", "Colocação de cílios postiços",
    ],
    sobrancelhas: [
      "Brow lamination", "Nanoblading", "Design Sobrancelhas", "Tintura Sobrancelha",
    ],
  };

  const titulos = {
    coloracao: "Coloração",
    corte: "Corte",
    maquiagem: "Maquiagem",
    nailDesign: "Nail Design",
    peEMao: "Pé & Mão",
    cilios: "Cílios",
    sobrancelhas: "Sobrancelhas",
  };

  const mensagem = (servico) => `Olá! Vim pelo site e gostaria de agendar ${servico}. Quais horários vocês têm?`;


  return (
    <section id="tabela-servicos" className="bg-[#f6eee3] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <header className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Nossos serviços</span>
          <h2 className="section-title mt-3">Serviços e tratamentos</h2>
          <p className="section-lead mt-4">
            Escolha uma categoria e toque no serviço para pedir seu horário pelo WhatsApp.
          </p>
        </header>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
          {/* Categorias: linha rolável no celular, coluna no computador */}
          <div
            role="tablist"
            aria-label="Categorias de serviços"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
          >
            {Object.keys(servicos).map((categoria) => {
              const selecionada = categoria === ativa;
              return (
                <button
                  key={categoria}
                  type="button"
                  role="tab"
                  id={`tab-${categoria}`}
                  aria-selected={selecionada}
                  aria-controls={`painel-${categoria}`}
                  onClick={() => setAtiva(categoria)}
                  className={`flex shrink-0 items-center justify-between gap-6 rounded-full px-5 py-3 text-left text-sm tracking-wide transition-colors duration-300 lg:rounded-none lg:border-l-2 lg:px-6 lg:py-4 ${
                    selecionada
                      ? "bg-[#5b3e36] text-white lg:border-[#5b3e36] lg:bg-transparent lg:font-heading lg:text-2xl lg:text-[#3a2e22]"
                      : "bg-white/60 text-[#6b5a50] hover:text-[#a86d60] lg:border-[#5b3e36]/10 lg:bg-transparent lg:font-heading lg:text-2xl"
                  }`}
                >
                  {titulos[categoria]}
                  <span className="hidden text-xs font-sans text-[#a07f6e] lg:inline">{servicos[categoria].length}</span>
                </button>
              );
            })}
          </div>

          {/* Serviços da categoria escolhida */}
          {/* Todas as categorias ficam no HTML para o Google; só a ativa aparece */}
          <div>
            {Object.entries(servicos).map(([categoria, lista]) => (
              <div
                key={categoria}
                id={`painel-${categoria}`}
                role="tabpanel"
                aria-labelledby={`tab-${categoria}`}
                hidden={categoria !== ativa}
                className="wa-pop"
              >
                <h3 className="sr-only">{titulos[categoria]}</h3>
                <ul className="grid border-t border-[#5b3e36]/15 sm:grid-cols-2 sm:gap-x-10">
                  {lista.map((servico) => (
                    <li key={servico}>
                      <Link
                        to={agendarPath(mensagem(servico))}
                        className="group flex min-h-[64px] items-center justify-between gap-4 border-b border-[#5b3e36]/15 px-1 font-heading text-xl text-[#3a2e22] transition-colors duration-300 hover:border-[#a86d60] hover:text-[#a86d60]"
                      >
                        {servico}
                        <span className="flex items-center gap-1 font-sans text-xs tracking-wide text-[#a07f6e] opacity-100 transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                          Agendar <span aria-hidden="true">→</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link to={agendarPath("Olá! Vim pelo site e gostaria de ajuda para escolher o serviço ideal para mim.")} className="btn-primary">
            Me ajude a escolher
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TabelaDeServicos;
