import { Code, Compass, Palette, Rocket, ShieldCheck, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA, type WorkflowStep } from '../config/portfolio';

function WorkflowIcon({ icon }: { icon: WorkflowStep['icon'] }) {
  const cls = 'w-5 h-5 text-[#D18BFF]';
  switch (icon) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'code':
      return <Code className={cls} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={cls} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export function WorkflowSection() {
  return (
    <section id="workflow" className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-7 sm:gap-10">
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              Development <span className="text-purple-accent">Workflow</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8] max-w-xl">
            How I take digital ideas from initial concept to live production websites
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {PORTFOLIO_DATA.workflow.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card-interactive rounded-2xl p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#812BFF]/20 border border-[#B44CFF]/35 flex items-center justify-center">
                  <WorkflowIcon icon={item.icon} />
                </div>
                <span className="font-mono text-xs font-semibold text-[#D18BFF] tabular-nums">
                  {item.step}.
                </span>
              </div>

              <h3 className="font-display font-semibold text-base sm:text-lg text-white">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#C9C5E8] leading-relaxed">
                {item.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
