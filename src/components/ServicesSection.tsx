import { ChevronRight, GraduationCap, Laptop, Layers, Rocket } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA, type ServiceItem } from '../config/portfolio';

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-6 h-6 sm:w-7 sm:h-7 text-[#D18BFF] shrink-0';
  switch (icon) {
    case 'laptop':
      return <Laptop className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'graduation-cap':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleServiceClick = (title: string) => {
    if (onSelectService) {
      onSelectService(title);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-7 sm:gap-10">
        {/* Centered Title with Subtle Side Lines (Matches Reference Image) */}
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="flex items-center justify-center gap-3.5 sm:gap-5">
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#B44CFF]/70"
            />
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              My <span className="text-purple-accent">Services</span>
            </h2>
            <span
              aria-hidden="true"
              className="w-10 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#B44CFF]/70"
            />
          </div>
          <p className="text-xs sm:text-sm text-[#C9C5E8]">What I can do for you</p>
        </div>

        {/* 2x2 Glass Cards Grid (Matches Reference Image mobile 2-col + desktop 2-col spacious) */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-5">
          {PORTFOLIO_DATA.services.map((service, index) => (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => handleServiceClick(service.title)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card-interactive group w-full text-left rounded-2xl p-3.5 sm:p-6 flex items-center justify-between gap-2.5 sm:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D18BFF]"
            >
              <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#812BFF]/20 border border-[#B44CFF]/35 flex items-center justify-center shrink-0 group-hover:bg-[#812BFF]/30 transition-colors">
                  <ServiceIcon icon={service.icon} />
                </div>

                <div className="min-w-0 flex flex-col gap-0.5 sm:gap-1">
                  <h3 className="font-display font-semibold text-sm sm:text-lg text-white leading-tight truncate">
                    {service.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#C9C5E8] leading-snug line-clamp-2 sm:hidden">
                    {service.shortSubtitle}
                  </p>
                  <p className="hidden sm:block text-sm text-[#C9C5E8] leading-relaxed">
                    {service.points.join(' · ')}
                  </p>
                </div>
              </div>

              <ChevronRight
                className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9C5E8] group-hover:text-[#D18BFF] group-hover:translate-x-0.5 transition-all shrink-0"
                aria-hidden="true"
              />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
