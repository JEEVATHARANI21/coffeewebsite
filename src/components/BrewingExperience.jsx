import React from 'react';
import { Gauge, Thermometer, ShieldCheck, Timer } from 'lucide-react';

export default function BrewingExperience() {
  const metrics = [
    { label: 'Extraction Bar', value: '9.0 Bars', icon: Gauge },
    { label: 'Water Temperature', value: '92°C', icon: Thermometer },
    { label: 'Infusion Time', value: '28 Seconds', icon: Timer },
    { label: 'Quality Standard', value: 'Grade A Arabica', icon: ShieldCheck }
  ];

  return (
    <section id="brewing" className="py-28 md:py-36 bg-coffee-espresso text-coffee-cream relative overflow-hidden border-t border-coffee-caramel/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-bold text-coffee-caramel">
              BARISTA TELEMETRY
            </span>

            <h2 className="font-serif text-4xl sm:text-6xl font-light text-coffee-cream tracking-tight leading-tight">
              SCIENTIFIC BREWING <br />
              <span className="italic font-normal text-coffee-gold">BARISTA ARTISTRY.</span>
            </h2>

            <p className="text-sm md:text-base text-coffee-muted font-sans font-light leading-relaxed">
              Every cup of Atelier Iced Caramel Latte undergoes real-time pressure calibration and temperature regulation to produce a smooth, rich espresso extraction with dense hazelnut crema.
            </p>
          </div>

          {/* Right Metrics Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-6">
            {metrics.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="glass-card-dark rounded-xl p-6 text-center border border-coffee-caramel/20 shadow-lg flex flex-col items-center justify-center space-y-3"
                >
                  <Icon className="w-6 h-6 text-coffee-caramel" />
                  <span className="font-serif text-2xl md:text-3xl font-bold text-coffee-cream">
                    {item.value}
                  </span>
                  <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-coffee-muted">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
