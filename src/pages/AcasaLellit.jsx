
import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import SectionCta from "../components/casa/SectionCta";
import GalleryWithMap from "../components/casa/GalleryWithMap";
import Footer from "../components/layout/Footer";
import ImageCarousel from "../components/casa/ImageCarousel";
import SectionServices from "../components/casa/SectionServices";
import Statistics from "../components/casa/Statistics";
import MarqueeSection from "../components/casa/MarqueeSection";
import TestimonialsSection from "../components/casa/TestimonialsSection";
import GallerySection from "../components/casa/GallerySection";
import WhatsApp from "../components/shared/FloatingWhatsApp";
import CookieConsent from "../components/shared/CookieConsent";
import CTASobrenos from "../components/casa/CTASobrenos";
import InstagramFeed from "../components/casa/InstagramFeed";
import { usePageMeta } from "../lib/usePageMeta";

const Home = () => {
  usePageMeta({
    title: "Serviços de beleza em Campinas | Casa L'Ellit",
    description: "Cortes, coloração e mechas, penteados, maquiagem e unhas com equipe especializada em Nova Campinas. Agende seu horário pelo WhatsApp.",
    path: "/casalellit",
  });

  const servicesItems = [
    "Transformação Capilar - Beleza que reflete sua essência",
    "Penteados Elegantes - Para seu dia especial",
    "Design de Sobrancelhas - Realce seu olhar",
    "Pacotes para Noivas - Momentos inesquecíveis",
    "Maquiagem Profissional - Beleza e confiança",
    "Manicure e Pedicure - Cuidados para suas mãos e pés",
  ];

  const momentsItems = [
    "Momentos Incríveis - Capturando sua beleza",
    "Transformações de Beleza - Antes e depois",
    "Penteados Maravilhosos - Brilhe em qualquer ocasião",
    "Noivas Radiantes - O dia mais importante",
    "Decoração Excepcional - Eventos memoráveis",
    "Galeria de Estilos - Inspirações para você",
  ];

  const testimonialsItems = [
    "‘Transformei meu visual e foi incrível!’ – Mariana",
    "‘Melhor salão que já frequentei!’ – Juliana",
    "‘Serviço de ponta e ambiente acolhedor!’ – Fernanda",
    "‘Me senti uma princesa no meu casamento!’ – Carolina",
    "‘Profissionais qualificados e atendimento impecável!’ – Beatriz",
    "‘Tudo perfeito, sem palavras!’ – Camila",
  ];

  return (
    <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="scroll-smooth"
        >
          <Navbar />
          <ImageCarousel />
          <SectionServices />
          <MarqueeSection items={servicesItems} />
          <CTASobrenos />
          <GallerySection />
          <MarqueeSection items={momentsItems} />
          <SectionCta />
          <MarqueeSection items={testimonialsItems} />
          <TestimonialsSection />
          <MarqueeSection items={servicesItems} />
          <Statistics />
          <InstagramFeed />
          <GalleryWithMap />
          <CookieConsent />
          <div className="fixed bottom-5 right-5 z-50">
            <WhatsApp />
          </div>
          <Footer />
        </motion.div>
    </>
  );
};

export default Home;