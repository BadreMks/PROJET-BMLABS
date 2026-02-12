import { useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Orbit, Sparkles, Wand2 } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs) => twMerge(clsx(inputs));

const revealContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.12,
    },
  },
};

const revealItem = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const features = [
  {
    icon: Sparkles,
    title: "Direction artistique chirurgicale",
    description:
      "Systèmes visuels premium guidés par la lumière, la typographie et des surfaces parfaitement calibrées.",
  },
  {
    icon: Orbit,
    title: "Motion au service de la lisibilité",
    description:
      "Animations Framer Motion subtiles pour renforcer la hiérarchie et donner un rythme éditorial à chaque section.",
  },
  {
    icon: Wand2,
    title: "Expérience hautement soignée",
    description:
      "Micro-interactions, états de survol et feedbacks fluides pour une sensation produit digne des meilleurs studios SaaS.",
  },
];

function Badge({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-slate-600 backdrop-blur-xl",
        className,
      )}
    >
      {children}
    </span>
  );
}

function Button({ children, variant = "primary", className }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors",
        variant === "primary"
          ? "bg-slate-900 text-slate-50 shadow-[0_14px_35px_-20px_rgba(15,23,42,0.5)]"
          : "border border-slate-200 bg-white text-slate-700 shadow-[0_14px_35px_-20px_rgba(15,23,42,0.2)]",
        className,
      )}
    >
      {children}
    </motion.button>
  );
}

function Card({ icon: Icon, title, description }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group rounded-3xl border border-slate-200/60 bg-white/75 p-7 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.16)] backdrop-blur-xl transition-colors hover:border-slate-300"
    >
      <div className="mb-5 inline-flex rounded-2xl border border-slate-200/80 bg-white p-3 text-slate-700 shadow-sm transition-colors group-hover:border-slate-300">
        <Icon size={18} strokeWidth={1.7} />
      </div>
      <h3 className="mb-3 text-lg font-semibold tracking-[-0.02em] text-slate-900">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-500">{description}</p>
    </motion.article>
  );
}

function Grain() {
  const texture = useMemo(
    () => ({
      backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.8'/%3E%3C/svg%3E\")",
    }),
    [],
  );

  return <div style={texture} className="pointer-events-none absolute inset-0 opacity-[0.04]" />;
}

export default function LandingPage() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const sectionY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-slate-50 to-[#F3F4F6] text-slate-700 [font-family:Inter,Geist,sans-serif]"
      onPointerMove={(event) => setPointer({ x: event.clientX, y: event.clientY })}
    >
      <Grain />

      <motion.div
        animate={{
          x: pointer.x - 240,
          y: pointer.y - 240,
        }}
        transition={{ type: "spring", stiffness: 60, damping: 18, mass: 0.2 }}
        className="pointer-events-none absolute size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.25),rgba(79,70,229,0.12)_35%,transparent_70%)] blur-3xl"
      />

      <motion.div
        animate={{ scale: [1, 1.08, 1], rotate: [0, 12, 0] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-28 -left-20 h-80 w-80 rounded-full bg-indigo-300/20 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.05, 1], rotate: [0, -10, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-52 -right-20 h-[28rem] w-[28rem] rounded-full bg-blue-300/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-10 lg:px-10">
        <motion.header style={{ y: heroY }} className="pt-6">
          <nav className="mb-20 flex items-center justify-between">
            <div className="text-sm font-semibold tracking-[-0.02em] text-slate-800">Platinum Studio</div>
            <Button variant="ghost" className="hidden sm:inline-flex">
              Voir le portfolio
            </Button>
          </nav>

          <motion.div
            variants={revealContainer}
            initial="hidden"
            animate="show"
            className="max-w-3xl"
          >
            <motion.div variants={revealItem}>
              <Badge>Digital Design Atelier</Badge>
            </motion.div>
            <motion.h1
              variants={revealItem}
              className="mt-7 text-4xl font-semibold leading-tight tracking-[-0.02em] text-slate-900 sm:text-5xl lg:text-6xl"
            >
              Des expériences web lumineuses, précises et inoubliables.
            </motion.h1>
            <motion.p
              variants={revealItem}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg"
            >
              Nous concevons des landing pages premium inspirées des standards Linear, Raycast et
              Apple : élégantes, performantes, avec un motion design fluide qui met en valeur votre
              proposition de valeur.
            </motion.p>
            <motion.div variants={revealItem} className="mt-10 flex flex-wrap gap-4">
              <Button>
                Réserver un audit
                <ArrowRight size={16} strokeWidth={1.8} />
              </Button>
              <Button variant="ghost">Découvrir nos process</Button>
            </motion.div>
          </motion.div>
        </motion.header>

        <motion.section style={{ y: sectionY }} className="mt-24 pb-20">
          <motion.div
            variants={revealContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-120px" }}
          >
            <motion.div variants={revealItem} className="mb-10 flex items-end justify-between gap-4">
              <div>
                <p className="mb-3 text-sm uppercase tracking-[0.1em] text-slate-500">Capabilities</p>
                <h2 className="text-3xl font-semibold tracking-[-0.02em] text-slate-900">
                  Un rendu premium pensé pour convertir.
                </h2>
              </div>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-3">
              {features.map((feature) => (
                <motion.div key={feature.title} variants={revealItem}>
                  <Card {...feature} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
}
