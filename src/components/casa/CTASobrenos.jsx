import React from "react";
import { Link } from "react-router-dom";
import { agendarPath } from "../../lib/whatsapp";

const MESSAGE = `Olá! Vim pelo site e gostaria de conhecer a Casa L'Ellit. Podemos agendar um horário?`;

const HistoriaETradicao = () => {
  
  return (
    <section id="HistoriaETradicao"
      className="relative py-20 w-full min-h-screen bg-cover bg-center lg:bg-fixed flex items-center"
      style={{
        backgroundImage: 'url("/CasaLelit/ambiente-piscina1-casa-lellit-campinas.webp")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      aria-label="Chamada para agendamento de serviços de beleza"
    >
      {/* Imagem de fundo */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2e241d]/55 via-[#2e241d]/65 to-[#2e241d]/80"></div>

      {/* Conteúdo sobre a história */}
      <div className="max-w-6xl mx-auto text-center relative z-10 px-6 md:px-12">
        {/* Título */}
        <h2 className="section-title on-photo mb-6">
          Bem-vinda à Casa L'Ellit, onde cada detalhe é pensado para você
        </h2>

        {/* Descrição */}
        <p className="section-lead on-photo max-w-2xl mx-auto mb-4">
          Aqui, não oferecemos apenas serviços de beleza – criamos experiências que conectam bem-estar, autoestima e exclusividade. Com mais de 15 anos de dedicação ao universo da beleza, transformamos cada visita em um momento único, celebrando o seu estilo e a sua individualidade.
        </p>

        <p className="section-lead on-photo max-w-2xl mx-auto mb-12">
          Nosso espaço é sofisticado, acolhedor e pensado para que você se sinta verdadeiramente em casa. Contamos com uma equipe apaixonada e produtos de altíssima qualidade para garantir resultados incríveis e que respeitam a sua essência. Na Casa L'Ellit, você é o centro de tudo.
        </p>

         {/* Botão de agendamento */}
        <Link to={agendarPath(MESSAGE)} className="btn-cream">
          Quero conhecer a Casa
        </Link>
      </div>
    </section>
  );
};

export default HistoriaETradicao;
