import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CaseVisual, type CaseTheme } from '@/components/react/CaseVisual';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PROJECT_CATEGORIES } from '@/lib/site';

export type ExplorerProject = {
  id: string;
  title: string;
  category: string;
  categoryKey: 'culture' | 'finance' | 'education' | 'agriculture';
  year: string;
  summary: string;
  theme: CaseTheme;
  tech: string[];
  featured?: boolean;
};

export function ProjectExplorer({ projects }: { projects: ExplorerProject[] }) {
  const [active, setActive] = React.useState('all');

  const counts = React.useMemo(() => {
    const map: Record<string, number> = { all: projects.length };
    for (const project of projects) {
      map[project.categoryKey] = (map[project.categoryKey] ?? 0) + 1;
    }
    return map;
  }, [projects]);

  const filtered = active === 'all' ? projects : projects.filter((p) => p.categoryKey === active);

  return (
    <div>
      <Tabs value={active} onValueChange={setActive}>
        <TabsList className="border-paper/15 bg-paper/[0.03]">
          {PROJECT_CATEGORIES.map((category) => (
            <TabsTrigger
              key={category.key}
              value={category.key}
              className="text-paper/55 data-[state=active]:bg-paper data-[state=active]:text-ink"
            >
              {category.label}
              <span className="ml-1.5 font-mono text-[10px] opacity-50">{counts[category.key] ?? 0}</span>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <motion.div layout className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: index * 0.035 }}
            >
              <a href={`/projects/${project.id}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden border border-paper/10">
                  <CaseVisual
                    theme={project.theme}
                    className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <Badge variant="light">{project.category}</Badge>
                    {project.featured && <Badge variant="vermilion">FEATURED</Badge>}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-paper/50">{project.year}</span>
                    <span className="flex size-9 items-center justify-center border border-paper/20 text-paper/60 transition-all duration-500 group-hover:border-vermilion group-hover:bg-vermilion group-hover:text-paper">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </div>
                <div className="pt-6">
                  <h3 className="font-display text-2xl leading-snug text-paper transition-colors group-hover:text-gold-2">
                    {project.title}
                  </h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-paper/55">{project.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="border border-paper/12 px-2 py-1 font-mono text-[10px] tracking-[0.08em] text-paper/45"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
