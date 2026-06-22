import { Sparkles, Heart, Scissors, User, Star, Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Sparkles,
  Heart,
  Scissors,
  User,
  Star,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <p className="text-sm uppercase tracking-widest text-accent font-medium mb-4">
            {siteContent.services.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-text mb-6">
            {siteContent.services.heading}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {siteContent.services.subtext}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {siteContent.services.items.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <div
                key={service.id}
                className={`bg-surface rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 ${
                  service.featured ? 'lg:col-span-2' : ''
                }`}
                data-reveal
                style={{
                  animation: `fadeUp 0.6s ease-out ${0.1 * index}s both`,
                }}
              >
                {/* Icon */}
                <div className="mb-6">
                  <Icon className="w-12 h-12 text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Pricing */}
                <p className="text-primary font-medium text-lg mb-4">
                  {service.pricing}
                </p>

                {/* Features (if available) */}
                {service.features.length > 0 && (
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm text-text-muted"
                      >
                        <Check className="w-4 h-4 text-accent flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
