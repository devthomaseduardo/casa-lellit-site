import ImageCarousel from "../casa/ImageCarousel";

// Texts sit in the darkest corner of each photo, away from the bride
const images = [
  {
    src: "/SlideNoivas/slide1.webp",
    alt: "Noiva com cabelo e maquiagem impecáveis na Casa L’Ellit em Campinas",
    text: "Sua beleza no grande dia",
    focus: "object-[55%_50%]",
    position: "lg:bottom-24 lg:right-28 lg:left-auto lg:items-end lg:text-right",
    shade: "lg:bg-gradient-to-l lg:from-black/70 lg:via-black/20 lg:to-transparent",
  },
  {
    src: "/SlideNoivas/slide2.webp",
    alt: "Noiva posando na Casa L’Ellit em Campinas com look elegante para casamento",
    text: "Elegância em cada detalhe",
    focus: "object-[55%_50%]",
    position: "lg:bottom-24 lg:right-28 lg:left-auto lg:items-end lg:text-right",
    shade: "lg:bg-gradient-to-l lg:from-black/70 lg:via-black/20 lg:to-transparent",
  },
  {
    src: "/SlideNoivas/slide3.webp",
    alt: "Preparação de noiva com maquiagem e penteado na Casa L’Ellit em Campinas",
    text: "Uma preparação sem pressa",
    focus: "object-[72%_50%]",
    position: "lg:bottom-24 lg:left-16 lg:right-auto",
    shade: "lg:bg-gradient-to-r lg:from-black/70 lg:via-black/20 lg:to-transparent",
  },
  {
    src: "/SlideNoivas/slide4.webp",
    alt: "Detalhes do penteado e maquiagem de noiva na Casa L’Ellit, especializada em casamentos em Campinas",
    text: "Do penteado ao último retoque",
    focus: "object-[35%_40%]",
    position: "lg:top-32 lg:bottom-auto lg:left-16 lg:right-auto",
    shade: "lg:bg-gradient-to-br lg:from-black/70 lg:via-black/20 lg:to-transparent",
  },
  {
    src: "/SlideNoivas/slide5.webp",
    alt: "Noiva e madrinhas no terraço da Casa L’Ellit em Campinas",
    text: "Momentos com quem você ama",
    focus: "object-[60%_50%]",
    position: "lg:bottom-24 lg:left-16 lg:right-auto",
    shade: "lg:bg-gradient-to-r lg:from-black/70 lg:via-black/20 lg:to-transparent",
  },
];

const NoivaSection = () => <ImageCarousel images={images} />;

export default NoivaSection;
