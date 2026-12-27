import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import SkeletonImage from "../shared/SkeletonImage";

const PROFILE_URL = "https://www.instagram.com/casalellit/";

// Static highlights; the Instagram API needs a token this site does not have
const posts = [1, 2, 3].map((n) => ({
  id: n,
  imageUrl: `/Instagram/instagram${n}.webp`,
  caption: `Publicação ${n} do Instagram da Casa L'Ellit`,
}));

const InstagramFeed = () => {
  return (
    <section id="instagram-feed" className="bg-[#f3ece3] py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* Texto e chamada */}
        <motion.div
          className="text-center lg:text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-white/70 py-2 pl-2 pr-5 shadow-sm ring-1 ring-[#5b3e36]/10 transition-colors hover:bg-white"
          >
            <img src="/logo.webp" alt="" className="h-10 w-10 rounded-full object-cover ring-1 ring-[#5b3e36]/10" />
            <span className="text-sm font-medium tracking-wide text-[#5b3e36]">@casalellit</span>
          </a>

          <h2 className="section-title mt-6">Siga-nos no Instagram</h2>
          <p className="section-lead mx-auto mt-4 max-w-md lg:mx-0">
            Transformações, noivas reais e os bastidores da Casa L&apos;Ellit. Acompanhe as novidades e veja de perto o
            nosso trabalho.
          </p>

          <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
            <FaInstagram className="text-lg" aria-hidden="true" />
            Seguir no Instagram
          </a>
        </motion.div>

        {/* Mosaico de fotos */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {posts.map((post, index) => (
            <motion.a
              key={post.id}
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${post.caption}, abrir no Instagram`}
              className={`group relative block overflow-hidden rounded-2xl shadow-lg ${
                index === 0 ? "row-span-2" : ""
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <SkeletonImage
                src={post.imageUrl}
                alt={post.caption}
                className={`block w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                  index === 0 ? "h-full min-h-[320px] sm:min-h-[460px]" : "aspect-square"
                }`}
              />
              <span className="absolute inset-0 flex items-center justify-center bg-[#3a2e22]/0 text-white opacity-0 transition-all duration-300 group-hover:bg-[#3a2e22]/45 group-hover:opacity-100">
                <FaInstagram className="text-3xl" aria-hidden="true" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
