import React, { useRef } from "react"; // Importando React
import Slider from "react-slick"; // Importando o Slider
import "slick-carousel/slick/slick.css"; // Estilos do Slider
import "slick-carousel/slick/slick-theme.css"; // Temas do Slider
import SkeletonImage from "../shared/SkeletonImage";
import { AUTOPLAY } from "../../lib/carousel";

// Main ImageCarousel Component
const ImageCarousel = ({ images: customImages }) => {
  const sliderRef = useRef(null); // Referência para o slider

  const defaultImages = [
    {
      src: "/SlideHome/noiva-cabelo-maquiagem-casa-lellit.webp",
      focus: "object-[50%_30%]",
      position: "lg:bottom-24 lg:right-28 lg:left-auto lg:items-end lg:text-right",
      shade: "lg:bg-gradient-to-l lg:from-black/75 lg:via-black/25 lg:to-transparent",
      alt: "Noiva com cabelo e maquiagem impecáveis na Casa L’Ellit em Campinas",
      text: "Detalhes que revelam a sua elegância",
    },
    {
      src: "/SlideHome/noiva-posando-casa-lellit-campinas.webp",
      focus: "object-[45%_30%]",
      position: "lg:top-[38%] lg:bottom-auto lg:left-16 lg:right-auto",
      shade: "lg:bg-gradient-to-r lg:from-black/50 lg:via-transparent lg:to-transparent",
      alt: "Noiva posando na Casa L’Ellit em Campinas com look elegante para casamento",
      text: "Beleza pensada para o seu grande dia",
    },
    {
      src: "/SlideHome/noiva-preparacao-casa-lellit-campinas.webp",
      focus: "object-[58%_30%]",
      position: "lg:bottom-24 lg:right-28 lg:left-auto lg:items-end lg:text-right",
      shade: "lg:bg-gradient-to-l lg:from-black/80 lg:via-black/30 lg:to-transparent",
      alt: "Preparação de noiva com maquiagem e penteado na Casa L’Ellit em Campinas",
      text: "Cabelo feito com técnica e cuidado",
    },
    {
      src: "/SlideHome/detalhes-noiva-cabelo-maquiagem-casa-lellit-campinas.webp",
      focus: "object-[40%_40%]",
      position: "lg:top-32 lg:bottom-auto lg:left-16 lg:right-auto",
      shade: "lg:bg-gradient-to-br lg:from-black/80 lg:via-black/35 lg:to-transparent",
      alt: "Detalhes do penteado e maquiagem de noiva na Casa L’Ellit, especializada em casamentos em Campinas",
      text: "Cada detalhe no tempo certo",
    },
  ];
  const images = customImages || defaultImages;

  // Configurações do slider
  const settings = {
    dots: true,
    infinite: false, // Desativando loop infinito
    speed: 1200, // Aumentando a transição de slides
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false, // Desativando autoplay
    arrows: true, // Ativando setas de navegação
    fade: true,
    cssEase: "ease-in-out",
    ...AUTOPLAY,
  };

  return (
    <section aria-label="Galeria Casa L’Ellit" className="hero-carousel relative w-full">
      <Slider {...settings} ref={sliderRef}>
        {images.map((image, index) => (
          <div key={index} className="relative h-[100svh] w-full">
            <SkeletonImage
              src={image.src}
              alt={image.alt}
              loading={index === 0 ? "eager" : "lazy"}
              className={`h-full w-full object-cover lg:object-center ${image.focus}`}
            />
            {/* Mobile: dark band at the bottom; desktop: shade only the side that holds the text */}
            <div
              className={`pointer-events-none absolute inset-0 max-lg:bg-gradient-to-t max-lg:from-black/80 max-lg:via-black/20 max-lg:to-transparent ${image.shade}`}
            />
            <div
              className={`hero-caption absolute left-6 right-24 bottom-24 flex max-w-md flex-col text-white sm:left-10 ${image.position}`}
            >
              <span className="text-[11px] uppercase tracking-[0.35em] text-white/75">Casa L’Ellit · Campinas</span>
              <p className="mt-3 font-heading text-3xl leading-tight drop-shadow-md sm:text-4xl lg:text-5xl">
                {image.text}
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default ImageCarousel;
