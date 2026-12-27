import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { label: "Profissionais", value: 20 }, // Número de profissionais no salão
  { label: "Anos de experiência", value: 15 }, // Anos de experiência da Casa L'Ellit
  { label: "Clientes atendidos", value: 35000 }, // Clientes atendidos
  { label: "Noivas atendidas", value: 2500 }, // Noivas atendidas
];

const DURATION_MS = 1800;

// Counts every number up together, so big and small values finish at the same time
function useCountUp(active) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / DURATION_MS, 1);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return progress;
}

const Statistics = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const progress = useCountUp(inView);

  return (
    <section
      ref={ref}
      className="relative w-full min-h-[70vh] py-20 bg-cover bg-center lg:bg-fixed flex items-center"
      style={{
        backgroundImage: 'url("/CasaLelit/ambiente-piscina1-casa-lellit-campinas.webp")',
      }}
      aria-label="A Casa L'Ellit em números"
    >
      <div className="absolute inset-0 z-10 bg-[#2e241d]/70"></div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 text-center">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
            >
              <p className="text-5xl sm:text-6xl font-heading text-white tabular-nums">
                {Math.round(stat.value * progress).toLocaleString("pt-BR")}
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.25em] text-white/75 sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
