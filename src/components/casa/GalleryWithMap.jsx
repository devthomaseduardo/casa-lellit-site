
import React, { useState } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { PiMapPinThin } from "react-icons/pi";
import { AUTOPLAY } from "../../lib/carousel";
import { hours, isOpenNow } from "../../lib/hours";

const GalleryWithMap = () => {
  const [showHours, setShowHours] = useState(false);

  const images = [
    "/CasaLelit/casa-lellit-campinas.webp",
    "/CasaLelit/ambinete-interno-casa-lellit-campinas.webp",
    "/CasaLelit/ambiente-piscina1-casa-lellit-campinas.webp",
    "/CasaLelit/ambiente-noivas-casa-lellit-campinas.webp",
    "/CasaLelit/ambiente-piscina2-casa-lellit-campinas.webp",
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    ...AUTOPLAY,
  };

  return (
    <section id="espaco" className="text-[#3a2e22] body-font relative">
      <div className="absolute inset-0 bg-[#f6eee3bb]">
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          marginHeight="0"
          marginWidth="0"
          title="map"
          scrolling="no"
          src="https://maps.google.com/maps?width=100%&height=600&hl=en&q=R.%20Maria%20Concei%C3%A7%C3%A3o%20F.%20de%20Andrade,%20209%20-%20Nova%20Campinas,%20Campinas%20-%20SP,%2013092-190&ie=UTF8&t=&z=14&iwloc=B&output=embed"
          style={{ filter: "grayscale(1) contrast(1.2) opacity(0.4)" }}
        ></iframe>
      </div>
      <div className="container px-5 py-24 mx-auto flex flex-col relative z-10">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 mb-8">
            <Slider {...settings}>
              {images.map((src, index) => (
                <div key={index} className="px-2">
                  <motion.img
                    src={src}
                    alt={`Descrição da imagem ${index + 1}`}
                    className="w-full h-80 object-cover rounded-lg shadow-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              ))}
            </Slider>
          </div>

          <div className="card md:w-1/2 p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h2 className="section-title !text-3xl">Conheça nosso espaço</h2>
              {isOpenNow() ? (
                <span className="rounded-full bg-[#3a6838]/10 px-3 py-0.5 text-sm text-[#3a6838]">Aberto agora</span>
              ) : (
                <span className="rounded-full bg-black/5 px-3 py-0.5 text-sm text-[#5b3e36]">Fechado agora</span>
              )}
            </div>
            <div className="flex items-center mb-4">
              <PiMapPinThin className="mr-3 shrink-0 text-2xl text-[#a07f6e]" aria-hidden="true" />
              <span className="!text-[15px] text-[#6b5a50]">R. Maria Conceição F. de Andrade, 209 - Nova Campinas, Campinas - SP, 13092-190</span>
            </div>
            <button
              onClick={() => setShowHours(!showHours)}
              className="mb-4 text-secondary-color hover:text-gray-dark transition duration-300 text-lg"
            >
              {showHours ? "Ocultar horários" : "Ver horários"}
            </button>
            {showHours && (
              <div className="bg-background-light p-4 rounded-lg shadow-sm">
                {Object.entries(hours).map(([day, time]) => (
                  <div key={day} className="flex items-center justify-between my-2">
                    <span className="mr-2 capitalize text-[15px] text-[#6b5a50]">{day}</span>
                    <span className={`text-[15px] ${time === "Fechado" ? "text-[#a86d60]" : "text-[#3a2e22]"}`}>
                      {time}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <div className="flex items-center">
              {/* Botão de Ver trajeto - Melhorado */}
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=R.%20Maria%20Concei%C3%A7%C3%A3o%20F.%20de%20Andrade,%20209%20-%20Nova%20Campinas,%20Campinas%20-%20SP,%2013092-190"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Ver trajeto
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryWithMap;