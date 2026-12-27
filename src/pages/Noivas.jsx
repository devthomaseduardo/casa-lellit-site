import React from 'react';
import Footer from '../components/layout/Footer';
import NoivasGaleria from '../components/noivas/NoivasGaleria';
import Navbar from '../components/layout/NavNoivas';
import TabelaDeServicos from '../components/noivas/TabelaDeServicos';
import DiaDaNoivaSection from '../components/noivas/DiaDaNoivaSection';
import NoivaSection from '../components/noivas/NoivaSection';
import MarqueeSection from '../components/casa/MarqueeSection';
import WhatsApp from "../components/shared/FloatingWhatsApp";
import VideoCTA from "../components/noivas/VideoCTA";
import ImageCTA from "../components/noivas/ImageCTA";
import DepoimentosSection from '../components/noivas/DepoimentosSection'; // Importando corretamente o componente
import { usePageMeta } from "../lib/usePageMeta";

const Noivas = () => {
  usePageMeta({
    title: "Dia da noiva em Campinas | Casa L'Ellit",
    description: "Cabelo, maquiagem e preparação para noivas e madrinhas em um espaço reservado em Nova Campinas. Mais de 2.500 noivas atendidas.",
    path: "/noivas",
  });

  // Itens para serviços de noivas
  const servicesItems = [
    "Transformação Capilar - A beleza que reflete sua essência",
    "Penteados Elegantes - Para o seu grande dia",
    "Design de Sobrancelhas - Realce seu olhar",
    "Pacotes para Noivas - Momentos inesquecíveis no seu casamento",
    "Maquiagem Profissional - Beleza e confiança para todas as ocasiões",
    "Manicure e Pedicure - Cuidados completos para suas mãos e pés",
  ];

  // Itens sobre momentos especiais e serviços para noivas
  const momentsItems = [
    "Momentos Incríveis - Capturando sua beleza e estilo",
    "Transformações de Beleza - Antes e depois impressionantes",
    "Penteados Maravilhosos - Para brilhar em qualquer ocasião",
    "Noivas Radiantes - O dia mais importante da sua vida",
    "Decoração Excepcional - Cada evento merece o melhor",
    "Galeria de Estilos - Inspirações para todas as ocasiões",
  ];

  // Itens para depoimentos (corrigido)
  const depoimentosItems = [
    "A Casa Casalellit proporcionou um dia inesquecível. Me senti linda e cuidada do começo ao fim.",
    "Equipe super profissional, com atenção a cada detalhe. Meu grande dia foi perfeito graças a eles.",
    "Sem palavras! A experiência foi maravilhosa, não poderia ter escolhido um lugar melhor para me preparar para o meu casamento.",
  ];

  return (
    <>
      <Navbar />
      <NoivaSection /> {/* Exibindo a seção da noiva */}
      <DiaDaNoivaSection />
      <NoivasGaleria />
      <MarqueeSection items={momentsItems} />
      <VideoCTA />
      <MarqueeSection items={momentsItems} />
            <TabelaDeServicos />
      <MarqueeSection items={servicesItems} />
<ImageCTA/>
      <DepoimentosSection items={depoimentosItems} /> {/* Corrigido para 'depoimentosItems' */}
      <div className="fixed bottom-5 right-5 z-50">
        <WhatsApp />
      </div>

      <Footer />
    </>
  );
};

export default Noivas;
