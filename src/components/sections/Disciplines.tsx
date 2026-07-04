import { motion } from "framer-motion";
import { Reveal, Eyebrow } from "@/components/Reveal";

const disciplines = [
  {
    title: "Robo Race",
    img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "Line Follower",
    img: "https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "RC Racing",
    img: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "FPV Drone Racing & Aeromodelling",
    img: "https://images.unsplash.com/photo-1508614999368-9260051292e5?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "Robo Hockey",
    img: "https://c7.alamy.com/comp/D0BH71/3d-render-of-a-robot-playing-icehockey-D0BH71.jpg",
  },
  {
    title: "Robo War",
    img: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=500&q=80",
  },
];

function CircuitPattern() {
  return (
    <svg viewBox="0 0 300 200" className="h-full w-full opacity-30" fill="none">
      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={i}
          x1={0}
          y1={i * 35 + 10}
          x2={300}
          y2={i * 35 + 10}
          stroke="#2a2a2f"
          strokeWidth="1"
        />
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <circle
          key={i}
          cx={((i * 23) % 290) + 10}
          cy={((i * 53) % 190) + 5}
          r="2.5"
          fill="#3b7bf6"
        />
      ))}
    </svg>
  );
}

export function Disciplines() {
  return (
    <section className="bg-panel px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow>Sports</Eyebrow>
          <h2 className="mt-2 font-heading text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Competition Disciplines
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {disciplines.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10"
              >
                <img
                  src={d.img}
                  alt={d.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <p className="absolute bottom-3 left-3 right-3 font-heading text-sm font-bold uppercase leading-tight text-white">
                  {d.title}
                </p>
              </motion.div>
            </Reveal>
          ))}

          <Reveal
            delay={disciplines.length * 0.06}
            className="hidden overflow-hidden rounded-lg border border-white/10 bg-background lg:block"
          >
            <CircuitPattern />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
