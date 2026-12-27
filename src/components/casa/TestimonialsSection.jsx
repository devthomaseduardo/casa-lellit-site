
import React from "react";
import { motion } from "framer-motion";
import TestimonialsCarousel from "../shared/TestimonialsCarousel";

const DepoimentosSection = () => {
  const depoimentos = [
    { name: "Maria Silva", feedback: "Meu cabelo para a formatura ficou simplesmente deslumbrante! Recebi tantos elogios!", rating: 5 },
    { name: "Joana Pereira", feedback: "O atendimento foi maravilhoso e o resultado superou minhas expectativas. As mechas ficaram perfeitas!", rating: 5 },
    { name: "Fernanda Souza", feedback: "A experiência foi incrível! Todos foram super atenciosos e o meu visual ficou exatamente como eu sonhei.", rating: 5 },
    { name: "Ana Costa", feedback: "Profissionais incríveis! Meu penteado de noiva ficou impecável. Super recomendo!", rating: 5 },
    { name: "Patrícia Lima", feedback: "Adorei o atendimento e o serviço prestado! Me senti como uma verdadeira princesa no meu dia especial.", rating: 5 },
    { name: "Carla Mendes", feedback: "Além de super profissionais, eles também são extremamente atenciosos. Amei o resultado!", rating: 5 },
    { name: "Renata Oliveira", feedback: "Eu estava nervosa, mas o atendimento me deixou tranquila e o resultado foi maravilhoso. Meus amigos não paravam de elogiar!", rating: 5 },
    { name: "Sofia Silva", feedback: "O serviço é impecável! Fiquei apaixonada pelo meu penteado de formatura, superando todas as minhas expectativas.", rating: 5 },
    { name: "Luciana Ribeiro", feedback: "Simplesmente perfeito! O cuidado com cada detalhe fez toda a diferença para o meu evento.", rating: 5 },
    { name: "Mariana Gomes", feedback: "Me senti maravilhosa no meu grande dia. A equipe da Casa L'Ellit foi sensacional!", rating: 5 },
    { name: "Luciana Martins", feedback: "Fiquei encantada com o atendimento. O meu cabelo estava lindo e durou o evento todo sem sair do lugar.", rating: 5 },
    { name: "Gabriela Almeida", feedback: "Excelente atendimento e resultados impecáveis. Meu cabelo ficou perfeito para o casamento.", rating: 5 },
    { name: "Juliana Costa", feedback: "Me deixaram completamente à vontade e entregaram um serviço de qualidade, o que fez toda a diferença.", rating: 5 },
    { name: "Elaine Silva", feedback: "Eu sou grata pela dedicação da equipe. Meu penteado foi perfeito, assim como eu imaginei!", rating: 5 },
    { name: "Beatriz Pinto", feedback: "Foi uma experiência maravilhosa do início ao fim. Meu visual estava incrível e o atendimento foi impecável.", rating: 5 },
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
O que nossas clientes dizem           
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
