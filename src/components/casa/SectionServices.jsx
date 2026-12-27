
import { motion } from "framer-motion";
import React, { useRef } from "react";
import Slider from "react-slick"; 
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SkeletonImage from "../shared/SkeletonImage";
import { AUTOPLAY } from "../../lib/carousel";
import { PiScissorsThin, PiCrownSimpleThin, PiPaintBrushThin, PiDropHalfThin, PiFlowerLotusThin, PiHandThin } from "react-icons/pi";
import { Link } from "react-router-dom";
import { agendarPath } from "../../lib/whatsapp";

// Dados dos serviços
const ICONS = {
  Cortes: PiScissorsThin,
  Noivas: PiCrownSimpleThin,
  Maquiagens: PiPaintBrushThin,
  "Coloração e Mechas": PiDropHalfThin,
  Penteados: PiFlowerLotusThin,
  Unhas: PiHandThin,
};

const servicesData = [
  {
    title: "Cortes",
    description: "Transforme-se com cortes que traduzem sua essência e estilo. Nossos especialistas criam o visual perfeito para você, combinando tendências modernas com técnica impecável.",
    images: [
      "/Servicos/cortes/1corte-cabelo-elegante-campinas.webp",
      "/Servicos/cortes/2corte-cabelo-elegante-campinas.webp",
    ],
    whatsappMessage: "Olá! Vim pelo site e gostaria de agendar um corte de cabelo. Quais horários vocês têm?",
    cta: "Agendar meu corte",
  },
  {
    title: "Noivas",
    description: "Porque no seu grande dia, cada detalhe importa. Nossos penteados e maquiagens exclusivos são criados para realçar sua beleza e fazer você se sentir única.",
    images: [
      "/Servicos/ServicoNoivas/noiva1-preparacao-noiva-casamento-casa-lellit.webp",
      "/Servicos/ServicoNoivas/noiva2-preparacao-noiva-casamento-casa-lellit.webp",
      "/Servicos/ServicoNoivas/noiva3-preparacao-noiva-casamento-casa-lellit.webp",
    ],
    whatsappMessage: "Olá! Vim pelo site e gostaria de saber mais sobre o dia de noiva na Casa L'Ellit.",
    cta: "Reservar meu dia de noiva",
  },
  {
    title: "Maquiagens",
    description: "Maquiagens que contam a sua história. Realce sua beleza com os melhores profissionais de Campinas. Você, ainda mais bela, em seus eventos. ",
    images: [
      "/Servicos/maquiagem/maquiagem1-noiva-casamento-casa-lellit.webp",
      "/Servicos/maquiagem/maquiagem2-noiva-casamento-casa-lellit.webp",
    ],
    whatsappMessage: "Olá! Vim pelo site e gostaria de agendar uma maquiagem. Quais horários vocês têm?",
    cta: "Agendar minha maquiagem",
  },
  {
    title: "Coloração e Mechas",
    description: "Mechas que transformam. Realce a beleza dos seus cabelos com técnicas modernas e personalizadas, realizadas pelos melhores especialistas de Campinas. ",
    images: [
      "/Servicos/coloracao/coloracao1-mechas-pintura-cabelo-profissional-casa-lellit.webp",
      "/Servicos/coloracao/coloracao2-mechas-pintura-cabelo-profissional-casa-lellit.webp",
    ],
    whatsappMessage: "Olá! Vim pelo site e gostaria de agendar uma coloração ou mechas. Podemos conversar?",
    cta: "Agendar minha coloração",
  },
  {
    title: "Penteados",
    description: "Deixe seu evento ainda mais especial com penteados criados para encantar. Técnicas únicas e personalização total para valorizar o seu estilo.",
    images: [
      "/Servicos/penteado/penteado1-noiva-casa-lellit-campinas.webp",
      "/Servicos/penteado/penteado2-noiva-casa-lellit-campinas.webp",
    ],
    whatsappMessage: "Olá! Vim pelo site e gostaria de agendar um penteado para um evento.",
    cta: "Agendar meu penteado",
  },
  {
    title: "Unhas",
    description: "Mãos e pés impecáveis para complementar sua beleza. Nossos serviços de manicure e alongamento revelam o cuidado que você merece.",
    images: [
      "/Servicos/unhas/manicure1-pedicure-noiva-casa-lellit-campinas.webp",
      "/Servicos/unhas/manicure2-pedicure-noiva-casa-lellit-campinas.webp",
    ],
    whatsappMessage: "Olá! Vim pelo site e gostaria de agendar manicure ou unhas em gel.",
    cta: "Agendar minhas unhas",
  },
];

const ServicesSection = () => {
  const sliderRefs = useRef([]); // Array de referências para cada carrossel

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false, // Desligado o autoplay
    arrows: false,
    fade: true,
    ...AUTOPLAY,
  };

  const jsonLdData = `{
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Corte de Cabelo",
    "description": "Corte moderno e personalizado realizado por profissionais especializados para atender suas necessidades de estilo.",
    "serviceType": "Corte de Cabelo",
    "provider": {
      "@type": "BeautySalon",
      "name": "Casa L'Ellit",
      "url": "https://www.lellit.com.br",
      "logo": "https://www.lellit.com.br/logo.png",
      "sameAs": "https://www.instagram.com/casalellit"
    }
  }`;

  return (
    <section id="servicos" className="py-32 bg-gradient-to-r from-[#F9F4E8] to-[#F7F0E1] text-[#3a2e22]" aria-labelledby="services-section">
      <div className="max-w-7xl mx-auto text-center px-6">
        {/* Título e Subtítulo */}
        <span className="eyebrow mb-3">Nossos serviços</span>
        <motion.h1
          id="gallery-section"
          className="section-title mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Cabelo, maquiagem e unhas em Nova Campinas
        </motion.h1>
        <p className="section-lead mx-auto mb-12 max-w-2xl">
          Cortes, coloração, penteados, maquiagem e unhas, com atendimento personalizado em um espaço pensado para você.
        </p>

        {/* Grid de serviços */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service, index) => {
            const Icon = ICONS[service.title] || PiFlowerLotusThin;
            return (
            <motion.article
              key={service.title}
              className="card card-media group flex w-full flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
            >
              {/* Foto com título sobreposto */}
              <div className="relative">
                <Slider
                  ref={(el) => (sliderRefs.current[index] = el)} // Armazenar a referência do carrossel individualmente
                  {...sliderSettings}
                  autoplaySpeed={4000 + index * 400}
                >
                  {service.images.map((image, idx) => (
                    <div key={idx} className="aspect-[4/5] w-full">
                      <SkeletonImage
                        src={image}
                        alt={`${service.title} na Casa L'Ellit, foto ${idx + 1}`}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  ))}
                </Slider>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <div className="pointer-events-none absolute bottom-0 left-0 p-6 text-left">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-sm">
                    <Icon className="text-xl" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-heading text-3xl font-normal text-white">{service.title}</h3>
                </div>
              </div>

              {/* Descrição do serviço */}
              <div className="flex flex-1 flex-col p-6 text-left">
                <p className="mb-6 text-[15px] leading-relaxed text-[#6b5a50]">{service.description}</p>
                <Link
                  to={agendarPath(service.whatsappMessage)}
                  className="btn-outline mt-auto w-full"
                >
                  {service.cta}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </motion.article>
            );
          })}
        </div>
      </div>

      {/* Dados Estruturados para SEO */}
      <script type="application/ld+json">
        {jsonLdData}
      </script>
    </section>
  );
};

export default ServicesSection;
