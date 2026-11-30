import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { ContactSection } from '@/app/components/ContactSection';

export const meta = () => {
  return [
    { title: "Ochrona Posadzek w Biurowcach - Pokrowcomat | MJM Innovations" },
    {
      name: "description",
      content: `Zredukuj koszty sprzątania i renowacji kamienia. Pokrowcomat eliminuje 'efekt papieru ściernego' na marmurze w lobby biurowym.`
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://mjminnovations.eu/office" },
    { property: "og:title", content: "Ochrona Posadzek w Biurowcach - Pokrowcomat | MJM Innovations" },
    {
      property: "og:description",
      content: "Zredukuj koszty sprzątania i renowacji kamienia. Pokrowcomat eliminuje 'efekt papieru ściernego' na marmurze w lobby biurowym."
    },
    { property: "og:image", content: "https://images.unsplash.com/photo-1749310726959-d8fccfef7ee4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb3Jwb3JhdGUlMjBvZmZpY2UlMjBsb2JieSUyMGludGVyaW9yfGVufDF8fHx8MTc3MDEyMzk1MXww&ixlib=rb-4.1.0&q=80&w=1080" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Jak pokrowcomaty wspierają standardy BHP w biurowcach klasy A?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "W obiektach o wysokim natężeniu ruchu, mokra podłoga w lobby to główne źródło incydentów. Nasze systemy są standardem w budynkach certyfikowanych w systemach BREEAM i LEED, podnosząc ocenę bezpieczeństwa obiektu."
            }
          }
        ]
      }
    }
  ]
}

export const links = () => {
  return [
    {
      rel: "icon",
      type: "image/png",
      href: "/favicon-96x96.png",
      sizes: "96x96",
    },
    { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    { rel: "shortcut icon", href: "/favicon.ico" },
    {
      rel: "apple-touch-icon",
      sizes: "180x180",
      href: "/apple-touch-icon.png",
    },
    { rel: "manifest", href: "/site.webmanifest" },
    {
      rel: "canonical",
      href: "https://mjminnovations.eu/office",
    }
  ];
};

export default function OfficePage() {
  const { language } = useLanguage();
  const { t } = useTranslation(language);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('kontakt');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="min-h-[60vh] md:min-h-[70vh] flex items-center relative bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1749310726959-d8fccfef7ee4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb3Jwb3JhdGUlMjBvZmZpY2UlMjBsb2JieSUyMGludGVyaW9yfGVufDF8fHx8MTc3MDEyMzk1MXww&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-30"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 py-20">
          <div className="max-w-3xl">
            <span className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-4 block">
              {t('office.subtitle')}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight font-serif">
              {t('office.title')}
            </h1>
            <p className="text-slate-200 text-lg md:text-xl mb-10 max-w-2xl font-light">
              {t('office.desc')}
            </p>
            <button
              onClick={scrollToContact}
              className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/30"
            >
              {t('office.btn')}
            </button>
          </div>
        </div>
      </section>

      {/* Problem Visualization */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6 font-serif">
                {t('office.prob.title')}
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                {t('office.prob.desc')}
              </p>
              <div className="bg-red-50 p-6 rounded-2xl border border-red-100/50">
                <h4 className="font-bold text-red-900 mb-4 text-sm uppercase tracking-wide">
                  {t('office.prob.list')}
                </h4>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center text-sm border-b border-red-200/60 pb-2">
                    <span className="text-red-800">{t('office.cost1')}</span>
                    <span className="font-bold text-red-900">{t('office.cost1.val')}</span>
                  </li>
                  <li className="flex justify-between items-center text-sm border-b border-red-200/60 pb-2">
                    <span className="text-red-800">{t('office.cost2')}</span>
                    <span className="font-bold text-red-900">{t('office.cost2.val')}</span>
                  </li>
                  <li className="flex justify-between items-center text-sm">
                    <span className="text-red-800">{t('office.cost3')}</span>
                    <span className="font-bold text-red-900">{t('office.cost3.val')}</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:w-1/2 flex items-center justify-center bg-slate-50 rounded-3xl p-8 border border-slate-100">
              <div className="text-center">
                <div className="text-6xl md:text-8xl font-bold text-blue-600 mb-2 tracking-tighter">
                  40%
                </div>
                <div className="text-xl font-bold text-slate-800 mb-4">{t('office.stat.title')}</div>
                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                  {t('office.stat.desc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-6 max-w-4xl">
          <h3 className="text-2xl font-bold text-center mb-10 font-serif">
            {t('office.faq.title')}
          </h3>
          <div className="space-y-4">
            <details className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group">
              <summary className="font-bold cursor-pointer flex justify-between items-center text-slate-800">
                <span>{t('office.faq.q1')}</span>
                <span className="bg-slate-100 rounded-full w-8 h-8 flex items-center justify-center group-open:rotate-45 transition">
                  <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-slate-600 text-sm leading-relaxed">
                {t('office.faq.a1')}
              </p>
            </details>
            <details className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group">
              <summary className="font-bold cursor-pointer flex justify-between items-center text-slate-800">
                <span>{t('office.faq.q2')}</span>
                <span className="bg-slate-100 rounded-full w-8 h-8 flex items-center justify-center group-open:rotate-45 transition">
                  <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-slate-600 text-sm leading-relaxed">
                {t('office.faq.a2')}
              </p>
            </details>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
