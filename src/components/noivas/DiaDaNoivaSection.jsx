
import { useRef } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BotaoAgendamento } from "../shared/BotaoAgendar"; // Botão de agendamento
import SkeletonImage from "../shared/SkeletonImage";
import { AUTOPLAY } from "../../lib/carousel";
import { PiPaintBrushThin, PiUsersThreeThin, PiGiftThin, PiCameraThin } from "react-icons/pi";

const DiaDaNoivaSection = () => {
  const imagens = [
    { src: '/DiaDaNoivaSection/dia-danoiva-casa-lellit-campinas1.webp' },
    { src: '/DiaDaNoivaSection/dia-danoiva-casa-lellit-campinas2.webp' },
    { src: '/DiaDaNoivaSection/dia-danoiva-casa-lellit-campinas3.webp' },
    { src: '/DiaDaNoivaSection/dia-danoiva-casa-lellit-campinas4.webp' },
    { src: '/DiaDaNoivaSection/dia-danoiva-casa-lellit-campinas6.webp' },
    { src: '/DiaDaNoivaSection/dia-danoiva-casa-lellit-campinas7.webp' },
    { src: '/DiaDaNoivaSection/dia-danoiva-casa-lellit-campinas9.webp' },
  ];

  const sliderRef = useRef(null); // Ref para o slider

  const settings = {
    dots: true,
    speed: 900,
    fade: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    ...AUTOPLAY,
  };

  // Everything below comes from the salon's own copy; no new promises
  const destaques = [
    { Icon: PiPaintBrushThin, titulo: "Cabelo e maquiagem", texto: "Penteado e make pensados para você e para o estilo do casamento." },
    { Icon: PiUsersThreeThin, titulo: "Madrinhas bem-vindas", texto: "Suas madrinhas são recebidas com o mesmo carinho e atenção." },
    { Icon: PiGiftThin, titulo: "Mimos especiais", texto: "Pequenos cuidados que deixam a preparação ainda mais leve." },
    { Icon: PiCameraThin, titulo: "Lembranças do dia", texto: "Um ambiente acolhedor para viver a preparação com quem você ama." },
  ];

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.7, delay },
  });

  return (
    <section id="dia-da-noiva" className="bg-[#f6eee3] py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20">
        {/* Fotos */}
        <motion.div className="card-media relative min-w-0" {...fade()}>
          <div className="overflow-hidden rounded-[1.75rem] shadow-[0_20px_60px_rgba(58,46,34,0.18)]">
            <Slider ref={sliderRef} {...settings}>
              {imagens.map((imagem, index) => (
                <div key={index} className="aspect-[4/5] w-full">
                  <SkeletonImage
                    src={imagem.src}
                    alt={`Noiva se preparando na Casa L’Ellit, foto ${index + 1}`}
                    className="block h-full w-full object-cover"
                  />
                </div>
              ))}
            </Slider>
          </div>
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-[#fbf7f1] px-6 py-4 shadow-[0_10px_30px_rgba(58,46,34,0.12)] ring-1 ring-[#5b3e36]/10 sm:left-8">
            <p className="font-heading text-3xl leading-none text-[#3a2e22]">+2.500</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#a07f6e]">noivas atendidas</p>
          </div>
        </motion.div>

        {/* Texto */}
        <div className="pt-6 lg:pt-0">
          <motion.span className="eyebrow" {...fade(0.1)}>
            Dia da noiva
          </motion.span>
          <motion.h1 className="section-title mt-4" {...fade(0.15)}>
            Seu dia de noiva na Casa L’Ellit, em Campinas
          </motion.h1>
          <motion.p className="section-lead mt-6 max-w-xl" {...fade(0.2)}>
            Uma manhã inteira dedicada a você. Cuidamos do cabelo e da maquiagem com calma, recebemos suas madrinhas
            com carinho e transformamos a preparação em uma lembrança tão especial quanto a cerimônia.
          </motion.p>

          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {destaques.map((item, index) => (
              <motion.li key={item.titulo} className="border-t border-[#5b3e36]/15 pt-5" {...fade(0.25 + index * 0.08)}>
                <item.Icon className="text-3xl text-[#a07f6e]" aria-hidden="true" />
                <h3 className="mt-2 font-heading text-xl text-[#3a2e22]">{item.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#6b5a50]">{item.texto}</p>
              </motion.li>
            ))}
          </ul>

          <motion.div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center" {...fade(0.5)}>
            <BotaoAgendamento />
            <a href="#noivasgaleria" className="nav-underline self-start text-sm tracking-wide text-[#5b3e36] hover:text-[#a86d60] sm:self-center">
              Ver noivas reais
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DiaDaNoivaSection;
