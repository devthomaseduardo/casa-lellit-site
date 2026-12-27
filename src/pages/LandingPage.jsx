
import { motion } from 'framer-motion';
import { FaFacebook, FaInstagram } from 'react-icons/fa'; // Importando ícones do react-icons
import { Link } from 'react-router-dom';
import { usePageMeta } from "../lib/usePageMeta";

const LandingPage = () => {
  usePageMeta({
    title: "Casa L'Ellit | Salão de beleza em Nova Campinas, Campinas/SP",
    description: "Cabelo, maquiagem, unhas e dia da noiva em um espaço exclusivo em Nova Campinas. Agende pelo WhatsApp.",
    path: "/",
  });

  return (
    <motion.div
      className="relative w-full min-h-[100svh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: "url('/CasaLelit/ambiente-piscina2-casa-lellit-campinas.webp')" }}  // Imagem de fundo
      >
        <div className="flex items-center justify-center w-full h-full bg-black bg-opacity-50">
          <div className="text-center text-white px-6 sm:px-12 md:px-24">
            <h1>
              <img
                src="/logo.png"
                alt="Casa L’Ellit"
                className="mx-auto mb-4 w-64 sm:w-80 md:w-96"
                style={{ filter: "invert(1) brightness(2)" }}
              />
            </h1>
            <p className="mb-8 text-sm sm:text-base uppercase tracking-[0.25em] text-white/85">
              Salão de beleza em Nova Campinas
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/casalellit" className="btn btn-light inline-flex h-14 w-64 items-center justify-center whitespace-nowrap px-4 text-center">
                Conheça os serviços
              </Link>
              <Link to="/noivas" className="btn btn-light inline-flex h-14 w-64 items-center justify-center whitespace-nowrap px-4 text-center">
                Dia da noiva
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Rodapé com ícones das redes sociais */}
      <div className="absolute bottom-6 w-full flex justify-center space-x-6 sm:space-x-8 md:space-x-10">
        <a
          href="https://www.instagram.com/casalellit"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram size={25} className="text-white hover:text-[#f46d40] transition-all duration-150" />
        </a>
        <a
          href="https://www.facebook.com/casalellit"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FaFacebook size={25} className="text-white hover:text-[#3b5998] transition-all duration-150" />
        </a>
      </div>
    </motion.div>
  );
};

export default LandingPage;
