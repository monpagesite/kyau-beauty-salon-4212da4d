import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <p className="text-sm uppercase tracking-widest text-accent font-medium mb-4">
            {siteContent.about.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-text mb-6">
            {siteContent.about.heading}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {siteContent.about.subtext}
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <div className="relative" data-reveal>
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={siteContent.about.imageUrl}
                alt="Kyau Beauty Salon Interior"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl -z-10" />
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8" data-reveal>
            {/* Story */}
            <div>
              <p className="text-lg text-text-muted leading-relaxed">
                {siteContent.about.story}
              </p>
            </div>

            {/* Credentials */}
            <div>
              <h3 className="font-serif text-2xl font-semibold text-text mb-4">
                Why Choose Us
              </h3>
              <ul className="space-y-3">
                {siteContent.about.credentials.map((credential, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <span className="text-text-muted">{credential}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Premium Brands */}
            <div>
              <h3 className="font-serif text-2xl font-semibold text-text mb-4">
                Premium Brands We Use
              </h3>
              <div className="flex flex-wrap gap-3">
                {siteContent.about.brands.map((brand, index) => (
                  <span
                    key={index}
                    className="inline-block bg-background text-text-muted text-sm px-4 py-2 rounded-full border border-border"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all font-medium"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#contact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Schedule a Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
