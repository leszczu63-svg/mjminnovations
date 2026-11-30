import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { ContactSection } from '@/app/components/ContactSection';
import { Settings, Tv, Zap, ZapOff, Check, Recycle } from 'lucide-react';

export const meta = () => {
  return [
    { title: "Specyfikacja Pokorowcomatów - Mechanic vs Digital | MJM Innovations" },
    {
      name: "description",
      content: `Porównaj modele: mechaniczne (bez prądu) oraz multimedialne. Sprawdź ekologiczne folie HDPE i biodegradowalne wkłady.`
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://mjminnovations.eu/technology" },
    { property: "og:title", content: "Specyfikacja Pokorowcomatów - Mechanic vs Digital | MJM Innovations" },
    {
      property: "og:description",
      content: "Porównaj modele: mechaniczne (bez prądu) oraz multimedialne. Sprawdź ekologiczne folie HDPE i biodegradowalne wkłady."
    },
    { property: "og:image", content: "https://mjminnovations.eu/devices.jpg" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Co wyróżnia pokrowcomaty MJM Innovations od zwykłych stojaków?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nasze urządzenia automatycznie nakładają pokrowiec na mokry parasol w ułamku sekundy, bez konieczności użycia rąk czy zasilania elektrycznego. Wykorzystujemy mechanizmy o wysokiej niezawodności, odporne na intensywne użytkowanie."
            }
          },
          {
            "@type": "Question",
            "name": "Czy stosowana folia podlega recyklingowi?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Tak, nasze pokrowce wykonane są z materiałów, które mogą być poddane recyklingowi, co wpisuje się w politykę zrównoważonego rozwoju nowoczesnych budynków."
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
      href: "https://mjminnovations.eu/technology",
    }
  ];
};

export default function TechnologyPage() {
  const { language } = useLanguage();
  const { t } = useTranslation(language);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="min-h-[50vh] flex items-center relative bg-gradient-to-r from-slate-900 to-slate-800">
        <div className={`absolute inset-0 bg-(image:--technology-bg) bg-cover bg-center opacity-20`}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 py-20">
          <div className="max-w-3xl">
            <span className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-4 block">
              {t('tech.subtitle')}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-serif">
              {t('tech.title')}
            </h1>
            <p className="text-slate-200 text-xl max-w-2xl font-light">
              {t('tech.desc')}
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {/* Mechanic */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-2xl">
                  <Settings className="w-8 h-8 text-slate-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 font-serif">
                    {t('tech.cat1.title')}
                  </h3>
                  <div className="text-slate-500 text-sm">{t('tech.cat1.sub')}</div>
                </div>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {t('tech.cat1.desc')}
              </p>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                <li className="flex items-center gap-2">
                  <ZapOff className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  <span>{t('tech.cat1.li1')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>{t('tech.cat1.li2')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>{t('tech.cat1.li3')}</span>
                </li>
              </ul>
            </div>

            {/* Digital */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-2xl">
                  <Tv className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 font-serif">
                    {t('tech.cat2.title')}
                  </h3>
                  <div className="text-purple-600 font-bold text-sm">{t('tech.cat2.sub')}</div>
                </div>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {t('tech.cat2.desc')}
              </p>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                <li className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  <span>{t('tech.cat2.li1')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-purple-500 flex-shrink-0" />
                  <span>{t('tech.cat2.li2')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-purple-500 flex-shrink-0" />
                  <span>{t('tech.cat2.li3')}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Eco Section */}
          <div className="bg-green-50 rounded-3xl p-8 md:p-12 border border-green-100">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/3 text-center">
                <Recycle className="w-20 h-20 text-green-500 mb-4 mx-auto" />
                <div className="font-bold text-green-800 text-xl">{t('tech.eco.title')}</div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-2xl font-bold text-green-900 mb-4 font-serif">
                  {t('tech.eco.head')}
                </h3>
                <p className="text-green-800 mb-6 leading-relaxed">
                  {t('tech.eco.desc')}
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100">
                    <div className="font-bold text-green-900 text-lg mb-1">
                      {t('tech.eco.opt1.title')}
                    </div>
                    <p className="text-xs text-green-700">{t('tech.eco.opt1.desc')}</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100">
                    <div className="font-bold text-green-900 text-lg mb-1">
                      {t('tech.eco.opt2.title')}
                    </div>
                    <p className="text-xs text-green-700">{t('tech.eco.opt2.desc')}</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100">
                    <div className="font-bold text-green-900 text-lg mb-1">
                      {t('tech.eco.opt3.title')}
                    </div>
                    <p className="text-xs text-green-700">{t('tech.eco.opt3.desc')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
