import { Phone, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-surface rounded-full blur-3xl opacity-60 -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-surface rounded-full blur-3xl opacity-40 -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="lg:col-span-7 space-y-8" data-reveal>
            {/* Badge */}
            <div
              className="inline-block"
              style={{
                animation: 'fadeUp 0.8s ease-out 0.1s both',
              }}
            >
              <span className="inline-flex items-center bg-accent/20 text-accent text-sm px-4 py-2 rounded-full font-medium">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold text-text leading-tight tracking-tight"
              style={{
                animation: 'fadeUp 0.8s ease-out 0.2s both',
                letterSpacing: '-0.02em',
                lineHeight: '1.1',
              }}
            >
              {siteContent.hero.headline}
            </h1>

            {/* Subtext */}
            <p
              className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed"
              style={{
                animation: 'fadeUp 0.8s ease-out 0.3s both',
                lineHeight: '1.7',
              }}
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 pt-4"
              style={{
                animation: 'fadeUp 0.8s ease-out 0.4s both',
              }}
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all font-medium"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector('#contact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {siteContent.hero.ctaPrimary}
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={`tel:${siteContent.business.phone}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-4 rounded-full hover:bg-primary/5 transition-all font-medium"
              >
                <Phone className="w-5 h-5" />
                {siteContent.hero.ctaSecondary}
              </a>
            </div>

            {/* Trust Badge */}
            <div
              className="flex items-center gap-2 pt-4"
              style={{
                animation: 'fadeUp 0.8s ease-out 0.5s both',
              }}
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-accent"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-text-muted">
                {siteContent.hero.trustBadge}
              </span>
            </div>
          </div>

          {/* Right Column - Image */}
          <div
            className="lg:col-span-5 relative"
            style={{
              animation: 'fadeUp 0.8s ease-out 0.3s both',
            }}
          >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={siteContent.hero.imageUrl}
                alt="Beautiful bride transformation at Kyau Beauty"
                className="w-full h-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-text/40 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
