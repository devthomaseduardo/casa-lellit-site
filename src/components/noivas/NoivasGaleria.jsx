
import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SkeletonImage from "../shared/SkeletonImage";
import { AUTOPLAY } from "../../lib/carousel";

const bridesImages = [
  {
    phrases: [
      "Preparando-se para o grande dia.",
      "A beleza que se revela a cada momento.",
      "Capturando a essência do amor.",
      "Sonhos se tornam realidade.",
    ],
    images: [
      "/NoivasGaleria/noiva1-casamento-cabelo-e-maquiagem-casa-lellit.webp",
      "/NoivasGaleria/noiva2-casamento-cabelo-e-maquiagem-casa-lellit.webp",
      "/NoivasGaleria/noiva3-casamento-cabelo-e-maquiagem-casa-lellit.webp",
    ],
  },
  {
    phrases: [
      "Cada detalhe conta uma história.",
      "Momento de reflexão e alegria.",
      "O amor está no ar.",
      "Sorrisos e emoções.",
      "O dia mais esperado.",
      "Transformações deslumbrantes.",
      "Memórias que durarão para sempre.",
    ],
    images: [
      "/NoivasGaleria/look-noiva-casamento-casa-lellit-campinas.webp",
      "/NoivasGaleria/preparacao1-noiva-casamento-casa-lellit.webp",
      "/NoivasGaleria/preparacao2-noiva-casamento-casa-lellit.webp",
      "/NoivasGaleria/preparacao3-noiva-casamento-casa-lellit.webp",
    ],
  },
  {
    phrases: [
      "A emoção do dia se aproxima.",
      "Sorrisos que iluminam o coração.",
      "Preparando-se para a nova vida.",
      "Amor e felicidade.",
      "A magia do dia.",
      "Momentos que aquecem o coração.",
      "Celebrando o amor.",
    ],
    images: [
      "/NoivasGaleria/detalhes7-noiva-cabelo-casa-lellit-campinas.webp",
      "/NoivasGaleria/detalhes1-noiva-cabelo-casa-lellit-campinas.webp",
      "/NoivasGaleria/detalhes2-noiva-cabelo-casa-lellit-campinas.webp",
      "/NoivasGaleria/detalhes4-noiva-cabelo-casa-lellit-campinas.webp",
      "/NoivasGaleria/detalhes5-noiva-cabelo-casa-lellit-campinas.webp",
      "/NoivasGaleria/detalhes6-noiva-cabelo-casa-lellit-campinas.webp",
    ],
  },
];

const NoivasGaleria = () => {

  // Cada card vai ter sua própria referência de slider
  const sliderRefs = useRef(bridesImages.map(() => React.createRef())); 

  const settings = {
    dots: true,
    infinite: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false, // Desabilitamos as setas nativas do slick
    responsive: [
      {
        breakpoint: 768, // Para telas menores que 768px
        settings: {
          dots: true, // Habilitar pontos de navegação
          slidesToShow: 1, // Mostrar 1 slide por vez
          slidesToScroll: 1, // Rolar 1 slide por vez
        },
      },
      {
        breakpoint: 1024, // Para telas menores que 1024px
        settings: {
          slidesToShow: 1, // Mostrar 1 slide por vez
          slidesToScroll: 1, // Rolar 1 slide por vez
        },
      },
    ],
    ...AUTOPLAY,
  };

  return (
    <section id="noivasgaleria" className="py-20 bg-[#f6eee3bb] text-white" aria-labelledby="services-section">
      <div className="max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        {/* Título */}
        <span className="eyebrow mb-3">Galeria</span>
        <h2 className="section-title mb-4">
          Noivas reais da Casa L'Ellit
        </h2>
        <p className="section-lead mx-auto mb-12 max-w-2xl">
          Descubra nossos pacotes personalizados para deixar seu grande dia ainda mais especial! Com muitos mimos para Você e Suas Madrinhas!
        </p>

        {/* Galeria de Imagens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {bridesImages.map((bride, brideIndex) => (
            <div key={brideIndex} className="group relative">
              {/* Slider */}
              <Slider ref={sliderRefs.current[brideIndex]} {...settings}>
                {bride.images.map((image, index) => (
                  <div key={index} className="relative">
                    {image.endsWith(".mp4") ? (
                      <video
                        src={image}
                        controls
                        className="w-full h-full object-cover rounded-lg shadow-lg"
                        autoPlay
                        loop
                        muted
                      />
                    ) : (
                      <SkeletonImage
                        src={image}
                        alt={`Casamento ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-300 rounded-lg shadow-lg"
                      />
                    )}
                    {bride.phrases[index] && (
                      <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white p-4">
                        <p className="font-heading text-xl">{bride.phrases[index]}</p>
                      </div>
                    )}
                  </div>
                ))}
              </Slider>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NoivasGaleria;