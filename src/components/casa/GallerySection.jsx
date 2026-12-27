import React, { useRef } from "react"; // Importando React e useRef
import Slider from "react-slick"; // Importando o Slider
import "slick-carousel/slick/slick.css"; // Estilos do Slider
import "slick-carousel/slick/slick-theme.css"; // Temas do Slider
import SkeletonImage from "../shared/SkeletonImage";
import { AUTOPLAY } from "../../lib/carousel";

// Dados das noivas
const noivasData = [
  {
    name: "Noiva 3",
    description: "Estilo e sofisticação em cada detalhe.",
    images: [
      "/Noivas Reais/noiva3-1.webp",
      "/Noivas Reais/noiva3-2.webp",
      "/Noivas Reais/noiva3-3.webp",
    ],
  },
  {
    name: "Noiva 1",
    description: "Detalhes e beleza deslumbrantes.",
    images: [
      "/Noivas Reais/noiva1-1.webp",
      "/Noivas Reais/noiva1-2.webp",
      "/Noivas Reais/noiva1-3.webp",
      "/Noivas Reais/noiva1-4.webp",
    ],
  },
  {
    name: "Noiva 4",
    description: "Um momento tão especial merece cuidado.",
    images: [
      "/Noivas Reais/noiva4-0.webp",
      "/Noivas Reais/noiva4-1.webp",
      "/Noivas Reais/noiva4-2.webp",
      "/Noivas Reais/noiva4-3.webp",
      "/Noivas Reais/noiva4-4.webp",
      "/Noivas Reais/noiva4-5.webp",
    ],
  },
];

const GallerySection = () => {
  // Inicializando um array de referências para cada slider
  const sliderRefs = useRef([]);

  // Configurações do slider
  const sliderSettings = {
    infinite: false, // Desativando loop infinito
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false, // Desativando autoplay
    arrows: false, // Desativando as setas padrão,
    ...AUTOPLAY,
  };

  return (
    <section className="relative w-full min-h-screen bg-cover bg-center flex items-center justify-center px-0 sm:px-6 py-24">
      <div className="max-w-7xl mx-auto text-center px-4">
        <span className="eyebrow mb-3">Noivas reais</span>
        <h2 className="section-title mb-4">
          Cuidando de cada detalhe do seu grande dia
        </h2>
        <p className="section-lead mx-auto mb-12 max-w-2xl">
          Inspire-se nas noivas que confiaram em nosso cuidado para o dia mais especial de suas vidas. Cada detalhe pensado para refletir sua beleza e tornar seu momento único. Seu grande dia começa aqui.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {noivasData.map((noiva, noivaIndex) => (
            <div key={noivaIndex} className="card group">
              <div className="relative overflow-hidden rounded-t-lg">
                {/* Carrossel específico para cada noiva */}
                <Slider
                  ref={(el) => (sliderRefs.current[noivaIndex] = el)} // Atribuindo uma referência única para cada slider
                  {...sliderSettings}
                >
                  {noiva.images.map((image, idx) => (
                    <div key={idx} className="w-full h-auto flex justify-center items-center">
                      <SkeletonImage
                        src={image} // Imagem carregada imediatamente
                        alt={`Imagem de noiva ${noiva.name}, foto ${idx + 1}`}
                        className="w-full max-h-[550px] object-cover rounded-t-lg"
                      />
                    </div>
                  ))}
                </Slider>
              </div>
              <div className="p-6 text-center">
                <p className="!text-[15px] text-[#6b5a50] leading-relaxed">
                  {noiva.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
