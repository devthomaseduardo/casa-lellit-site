
import React from "react";
import { motion } from "framer-motion";
import TestimonialsCarousel from "../shared/TestimonialsCarousel";

const DepoimentosSection = () => {
  const depoimentos = [
    {
      name: "Mariana S.",
      feedback: "O meu Dia da Noiva na Casa Casalellit foi absolutamente mágico! Fui tratada com tanto carinho, e tudo aconteceu do jeitinho que eu sonhei.",
      rating: 5,
    },
    {
      name: "Juliana A.",
      feedback: "A experiência foi única! Cada detalhe foi pensado para me proporcionar um dia perfeito. Me senti confortável e linda do começo ao fim.",
      rating: 5,
    },
    {
      name: "Fernanda M.",
      feedback: "Nunca imaginei que poderia me sentir tão especial. A equipe da Casa Casalellit fez todo o processo de preparação tão incrível e emocionante!",
      rating: 5,
    },
    {
      name: "Sofia T.",
      feedback: "O atendimento foi impecável! A atenção aos detalhes fez toda a diferença. Me senti cuidada e única em cada momento.",
      rating: 5,
    },
    {
      name: "Carla P.",
      feedback: "O serviço é de altíssima qualidade. Não só o dia foi perfeito, mas a preparação para o casamento foi igualmente maravilhosa!",
      rating: 4,
    },
    {
      name: "Ana L.",
      feedback: "O carinho da equipe e o ambiente acolhedor tornaram o meu dia inesquecível. Cada detalhe foi pensado para me deixar confortável e feliz!",
      rating: 5,
    },
  ];

  return (
    <section id="depoimentos" className="py-24 sm:py-28 bg-[#f3ece3]" aria-labelledby="depoimentos-section">
      <div className="max-w-6xl mx-auto px-4 xl:px-0">
        <header className="text-center mb-12">
          <span className="eyebrow mb-3">Depoimentos</span>
          <motion.h2
            className="section-title mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            O que nossas noivas dizem
          </motion.h2>
          <motion.p
            className="section-lead max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Cada história compartilhada por nossas noivas é um testemunho do amor, cuidado e dedicação que colocamos em cada momento.
          </motion.p>
        </header>

        <TestimonialsCarousel items={depoimentos} />
      </div>
    </section>
  );
};

export default DepoimentosSection;
