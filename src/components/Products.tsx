import React from 'react';
import { Paintbrush, TreePine, DoorClosed, Construction, ArrowRight, CornerDownRight } from 'lucide-react';

interface Category {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  bgClass: string;
  icon: React.ReactNode;
}

interface ProductsProps {
  onSelectVernici: () => void;
  onSelectCategory: (catId: string) => void;
}

export default function Products({ onSelectVernici, onSelectCategory }: ProductsProps) {
  const categories: Category[] = [
    {
      id: 'vernici',
      title: 'Vernici',
      description: 'Idropitture premium, smalti e finiture decorative su misura.',
      longDescription: 'Esplora la nostra selezione di vernici ecologiche ad altissima copertura, smalti satinati, opachi o lucidi, e decorativi per pareti interne ed esterne.',
      bgClass: 'bg-bg-surface border border-white/5 hover:border-accent-link/30',
      icon: <Paintbrush className="w-8 h-8 text-accent-link" />,
    },
    {
      id: 'prati',
      title: 'Prati Sintetici',
      description: 'Erba sintetica di alta gamma per giardini e terrazzi sempre verdi.',
      longDescription: 'Manti erbosi sintetici drenanti, soffici e dall\'aspetto incredibilmente naturale. Ideali per animali domestici, resistenti al calpestio e ai raggi UV.',
      bgClass: 'bg-bg-surface border border-white/5 hover:border-accent-link/30',
      icon: <TreePine className="w-8 h-8 text-accent-link" />,
    },
    {
      id: 'porte',
      title: 'Porte',
      description: 'Porte interne e blindati tra estetica, sicurezza e funzionalità.',
      longDescription: 'Porte battenti, scorrevoli, a scomparsa o filomuro. Finiture in legno massello, laminato premium o vetro satinato realizzate su misura per ogni ambiente.',
      bgClass: 'bg-bg-surface border border-white/5 hover:border-accent-link/30',
      icon: <DoorClosed className="w-8 h-8 text-accent-link" />,
    },
    {
      id: 'accessori',
      title: 'Accessori',
      description: 'Attrezzatura professionale per tinteggiatura e posa.',
      longDescription: 'Pennelli in setola naturale, rulli antigoccia, nastri per mascherature di precisione, primer, rasanti e solventi per finiture impeccabili.',
      bgClass: 'bg-bg-surface border border-white/5 hover:border-accent-link/30',
      icon: <Construction className="w-8 h-8 text-accent-link" />,
    },
  ];

  return (
    <section id="prodotti" className="bg-bg-main px-6 py-28 border-b border-bg-surface">
      <div className="max-w-[88rem] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-text-muted block mb-3">
              Soluzioni d'Arredo
            </span>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-text-primary">
              I Nostri Prodotti
            </h2>
          </div>
          <p className="text-text-muted text-lg max-w-md mt-4 md:mt-0 leading-relaxed">
            Una gamma completa di materiali d'eccellenza, selezionati dai migliori produttori per garantire durata, resa estetica e sostenibilità.
          </p>
        </div>

        {/* 4-column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                if (category.id === 'vernici') {
                  onSelectVernici();
                } else {
                  onSelectCategory(category.id);
                }
              }}
              className={`flex flex-col justify-between text-left p-8 rounded-3xl min-h-[18rem] transition-all duration-300 group cursor-pointer border ${category.bgClass} focus:outline-none`}
            >
              {/* Top: Icon & Arrow */}
              <div className="flex items-center justify-between w-full">
                <div className="p-3 bg-bg-main rounded-2xl shadow-sm border border-white/5">
                  {category.icon}
                </div>
                <div className="w-10 h-10 rounded-full bg-bg-main flex items-center justify-center border border-white/5 opacity-0 transform translate-x-[-10px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 shadow-sm">
                  <ArrowRight className="w-4 h-4 text-accent-link" />
                </div>
              </div>

              {/* Bottom: Title & Text */}
              <div className="mt-8">
                <h3 className="text-2xl font-medium text-text-primary mb-3 flex items-center gap-2">
                  {category.title}
                </h3>
                <p className="text-text-muted text-sm md:text-base leading-relaxed">
                  {category.description}
                </p>
                {category.id === 'vernici' ? (
                  <span className="inline-flex items-center text-xs font-semibold text-accent-link uppercase mt-4 gap-1 tracking-wider">
                    Esplora palette <CornerDownRight className="w-3.5 h-3.5 animate-pulse" />
                  </span>
                ) : (
                  <span className="inline-flex items-center text-xs font-semibold text-text-muted uppercase mt-4 gap-1 tracking-wider group-hover:text-text-primary transition-colors duration-200">
                    Vedi dettagli
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
