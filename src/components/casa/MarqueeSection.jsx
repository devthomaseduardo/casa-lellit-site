// Decorative band of words; duplicated once so the loop is seamless
const MarqueeSection = ({ items }) => {
  if (!Array.isArray(items) || items.length === 0) return null;

  const words = items.map((item) => item.replace(/\s+-\s+/g, " · "));

  return (
    <div className="marquee group relative overflow-hidden border-y border-[#5b3e36]/10 bg-[#efe5d9] py-5 sm:py-6" aria-hidden="true">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#efe5d9] to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#efe5d9] to-transparent sm:w-32" />
      <div className="animate-marquee-smooth flex w-max items-center group-hover:[animation-play-state:paused]">
        {[...words, ...words].map((word, index) => (
          <span key={index} className="flex items-center">
            <span className="whitespace-nowrap px-6 font-heading text-2xl italic text-[#5b3e36] sm:px-10 sm:text-3xl">
              {word}
            </span>
            <span className="text-sm text-[#c1a192]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeSection;
