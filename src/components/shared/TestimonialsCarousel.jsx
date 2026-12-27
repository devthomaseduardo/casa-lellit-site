import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AUTOPLAY } from "../../lib/carousel";

const settings = {
  dots: true,
  speed: 700,
  slidesToShow: 3,
  slidesToScroll: 1,
  ...AUTOPLAY,
  autoplaySpeed: 5000,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2 } },
    { breakpoint: 640, settings: { slidesToShow: 1 } },
  ],
};

const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

// Testimonial cards that advance on their own, three per row on desktop
const TestimonialsCarousel = ({ items }) => (
  <div className="testimonials -mx-3">
    <Slider {...settings}>
      {items.map((item) => (
        <div key={item.name} className="h-full px-3 pb-10 pt-2">
          <figure className="card flex h-full min-h-[300px] flex-col p-8 text-left">
            <span aria-hidden="true" className="font-heading text-6xl leading-none text-[#c1a192]">
              “
            </span>
            <div className="mt-2 flex gap-0.5 text-[#c9a227]" aria-label={`${item.rating} de 5 estrelas`}>
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < item.rating ? "" : "text-[#d8cfc6]"}>
                  ★
                </span>
              ))}
            </div>
            <blockquote className="mt-4 flex-1">
              <p className="font-heading text-xl leading-relaxed text-[#3a2e22]">{item.feedback}</p>
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-[#5b3e36]/10 pt-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#5b3e36] text-sm font-medium text-white">
                {initials(item.name)}
              </span>
              <span>
                <span className="block font-medium text-[#3a2e22]">{item.name}</span>
                <span className="block text-sm text-[#5b3e36]/70">Cliente Casa L&apos;Ellit</span>
              </span>
            </figcaption>
          </figure>
        </div>
      ))}
    </Slider>
  </div>
);

export default TestimonialsCarousel;
