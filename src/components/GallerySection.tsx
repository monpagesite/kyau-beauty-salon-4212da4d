import { useState } from 'react';
import { siteContent } from '../lib/siteContent';

export default function GallerySection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-16 md:py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" data-reveal>
          <p className="text-sm uppercase tracking-widest text-accent font-medium mb-4">
            {siteContent.gallery.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-text mb-6">
            {siteContent.gallery.heading}
          </h2>
          <p className="text-lg text-text-muted leading-relaxed">
            {siteContent.gallery.subtext}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {siteContent.gallery.images.map((item, index) => (
            <div
              key={item.id}
              className="group relative"
              data-reveal
              style={{
                animation: `fadeUp 0.6s ease-out ${0.15 * index}s both`,
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Before/After Container */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
                {/* Before Image */}
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    opacity: hoveredIndex === index ? 0 : 1,
                  }}
                >
                  <img
                    src={item.before}
                    alt={`${item.caption} - Before`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-text/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="inline-block bg-white/90 text-text text-sm font-medium px-4 py-2 rounded-full">
                      Before
                    </span>
                  </div>
                </div>

                {/* After Image */}
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    opacity: hoveredIndex === index ? 1 : 0,
                  }}
                >
                  <img
                    src={item.after}
                    alt={`${item.caption} - After`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-text/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="inline-block bg-primary text-white text-sm font-medium px-4 py-2 rounded-full">
                      After
                    </span>
                  </div>
                </div>
              </div>

              {/* Caption */}
              <div className="mt-4">
                <h3 className="font-serif text-xl font-semibold text-text">
                  {item.caption}
                </h3>
                <p className="text-sm text-text-muted mt-1">
                  Hover to see transformation
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16" data-reveal>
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
            Book Your Transformation
          </a>
        </div>
      </div>
    </section>
  );
}
