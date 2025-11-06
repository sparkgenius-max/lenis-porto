import React from 'react';
import { SERVICES } from '../constants';
import { ArrowUpIcon } from './icons';
import { useLenis } from './LenisScrollProvider';

const Services: React.FC = () => {
  const headerHeight = '6rem'; // Approximate height of the fixed header
  const lenis = useLenis();

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
    }
  };

  return (
    <div className="bg-white">
      <section id="services" className="container mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:justify-between items-start gap-8 mb-16">
          <h2 className="text-2xl font-semibold text-neutral-500 tracking-wide flex-shrink-0">
            <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3"></span>
            Services
          </h2>
          <p className="text-[34px] font-normal leading-snug max-w-[700px]">
            From strategy to execution, we offer tailored design solutions to bring your vision to life. I craft designs that make a difference.
          </p>
        </div>

        <div className="relative pb-24">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="sticky w-full"
              style={{ top: headerHeight }}
            >
              <div
                className="bg-white pt-12 pb-24"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div>
                        <p className="text-neutral-500 mb-2">{service.id}</p>
                        <h3 className="text-3xl font-bold">{service.title}</h3>
                    </div>
                    <div className="md:pt-8">
                        <p className="text-neutral-600">{service.description}</p>
                    </div>
                    <div>
                        <div className="bg-neutral-100 rounded-2xl overflow-hidden aspect-video">
                            <img 
                                src={service.imageUrl} 
                                alt={service.title} 
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll to top button */}
        <div className="mt-16 flex justify-center">
          <button 
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-neutral-500 hover:text-neutral-800 transition-colors group"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUpIcon className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Services;