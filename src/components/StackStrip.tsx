
import { motion } from 'framer-motion';
import {
  Braces,
  Database,
  GitBranch,
  Layers,
  Network,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';

import { SKILLS } from '../data/skills';
import type { SkillItem } from '../types/portfolio';

function TechIcon({
  name,
  category,
}: {
  name: string;
  category: SkillItem['category'];
}) {
  const cls = 'h-6 w-6 shrink-0 text-[#8494B0] opacity-70';

  if (name === 'React' || name === 'HTML5' || name === 'CSS3' || name === 'Bootstrap 5') {
    return <Layers className={cls} />;
  }

  if (name === 'JavaScript' || name === 'Python' || name === 'Java' || name === 'C++') {
    return <Braces className={cls} />;
  }

  if (category === 'Datos y persistencia') return <Database className={cls} />;
  if (category === 'Redes e infraestructura') return <Network className={cls} />;
  if (category === 'Gestión colaborativa') return <GitBranch className={cls} />;
  if (category === 'Inteligencia artificial') return <Sparkles className={cls} />;

  if (['Node.js', 'FastAPI', 'GraphQL', 'APIs REST'].includes(name)) {
    return <Server className={cls} />;
  }

  return <Terminal className={cls} />;
}

function TechItems({ clone = false }: { clone?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={clone || undefined}
    >
      {SKILLS.map((skill, index) => (
        <div
          key={`${clone ? 'clone' : 'main'}-${skill.name}-${index}`}
          className="group flex shrink-0 items-center gap-3 px-7"
          title={skill.name}
        >
          <TechIcon name={skill.name} category={skill.category} />

          <span className="whitespace-nowrap font-display text-[13px] font-medium tracking-tight text-[#8494B0] transition-colors duration-300 group-hover:text-[#DCE7FA]">
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export function StackStrip() {
  return (
    <section
      aria-label="Stack y herramientas"
      className="relative w-full overflow-hidden border-y border-[#1B2940]/70 bg-[#080D18]"
    >
      <div className="flex min-h-[66px] items-center">

        {/* Título fijo */}
        <div className="relative z-10 hidden shrink-0 items-center self-stretch border-r border-[#1B2940]/70 bg-[#080D18] px-8 md:flex">
          <span className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8494B0]">
            Stack & Herramientas
          </span>
        </div>

        {/* Marquee automático */}
        <div
          className="relative min-w-0 flex-1 overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(90deg, transparent 0%, black 3%, black 97%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, black 3%, black 97%, transparent 100%)',
          }}
        >
          <motion.div
            className="flex w-max items-center"
            initial={{ x: '0%' }}
            animate={{ x: '-50%' }}
            transition={{
              duration: 38,
              ease: 'linear',
              repeat: Infinity,
              repeatType: 'loop',
            }}
            style={{
              willChange: 'transform',
            }}
          >
            <TechItems />
            <TechItems clone />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
