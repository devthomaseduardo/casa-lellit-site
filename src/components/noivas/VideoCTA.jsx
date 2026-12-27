
import React from "react";
import { Link } from "react-router-dom";
import { agendarPath } from "../../lib/whatsapp";

const MESSAGE = `Olá! Vim pelo site e gostaria de reservar meu dia de noiva na Casa L'Ellit. Quais datas estão disponíveis?`;

const CTA = () => {

  return (
    <section
      className="relative py-16 w-full min-h-screen bg-cover bg-center lg:bg-fixed flex items-center"
      style={{
        backgroundImage: 'url("/madrinhas2.webp")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      aria-label="Chamada para agendamento de serviços de beleza"
    >
      {/* Sobreposição de fundo */}
      <div className="absolute inset-0 bg-black opacity-60"></div>

      <div className="max-w-7xl mx-auto text-center relative z-10 px-6 sm:px-12">
        {/* Título principal */}
        <h3 className="section-title on-photo mb-6">
                Agende seu dia de noiva
        </h3>

        {/* Descrição */}
        <p className="section-lead on-photo max-w-2xl mx-auto mb-8">
                         Aproveite um atendimento personalizado para o seu grande dia.

        </p>

        {/* Botão de agendamento */}
        <Link to={agendarPath(MESSAGE)} className="btn-cream">
          Reservar meu dia de noiva
        </Link>
      </div>
    </section>
  );
};

export default CTA;
