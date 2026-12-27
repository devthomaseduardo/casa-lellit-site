
import React from "react";
import { Link } from "react-router-dom";
import { agendarPath } from "../../lib/whatsapp";

const MESSAGE = `Olá! Vim pelo site da Casa L'Ellit e gostaria de agendar um horário.`;

const CTA = () => {

  return (
    <section
      className="relative py-16 w-full min-h-screen bg-cover bg-center lg:bg-fixed flex items-center"
      style={{
        backgroundImage: 'url("/CasaLelit/ambiente-piscina1-casa-lellit-campinas.webp")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      aria-label="Chamada para agendamento de serviços de beleza"
    >
      {/* Sobreposição de fundo */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2e241d]/55 via-[#2e241d]/65 to-[#2e241d]/80"></div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10 px-6 sm:px-12">
        {/* Título principal */}
        <h2 className="section-title on-photo mb-6">
          Descubra um espaço onde beleza e sofisticação se encontram
        </h2>

        {/* Descrição */}
        <p className="section-lead on-photo max-w-2xl mx-auto mb-8">
         Uma estrutura que inspira e encanta em cada detalhe! Nossa equipe está pronta para transformar seu dia 
        </p>

        {/* Botão de agendamento */}
        <Link to={agendarPath(MESSAGE)} className="btn-cream">
          Agendar meu horário
        </Link>
      </div>
    </section>
  );
};

export default CTA;
