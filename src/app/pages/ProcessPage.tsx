import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { ContactSection } from '@/app/components/ContactSection';
import { Check } from 'lucide-react';

export const meta = () => {
  return [
    { title: "Darmowy Audyt i Test Pokrowcomatu - Bezpieczny Pilot | MJM Innovations" },
    {
      name: "description",
      content: `Nie kupuj kota w worku. Zamów darmowy audyt wejścia i przetestuj urządzenie przez 7 dni w swoim obiekcie bez zobowiązań.`
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://mjminnovations.eu/process" },
    { property: "og:title", content: "Darmowy Audyt i Test Pokrowcomatu - Bezpieczny Pilot | MJM Innovations" },
    {
      property: "og:description",
      content: "Nie kupuj kota w worku. Zamów darmowy audyt wejścia i przetestuj urządzenie przez 7 dni w swoim obiekcie bez zobowiązań."
    },
    { property: "og:image", content: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1950&q=80" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Jak wygląda wdrożenie systemów MJM Innovations w obiekcie?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Proces obejmuje analizę natężenia ruchu w strefie wejściowej, dobór odpowiednich urządzeń oraz dostawę w pełni gotowych do pracy systemów wraz z zapasem wkładów ochronnych."
            }
          },
          {
            "@type": "Question",
            "name": "Czy oferujecie serwis i wsparcie po zakupie?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Tak, zapewniamy pełną opiekę posprzedażową, w tym szybkie dostawy materiałów eksploatacyjnych oraz wsparcie techniczne, aby strefa wejściowa zawsze pozostała bezpieczna."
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
      href: "https://mjminnovations.eu/process",
    }
  ];
};

export default function ProcessPage() {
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
      <section className="min-h-[50vh] flex items-center relative bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 py-20">
          <div className="max-w-3xl">
            <span className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-4 block">
              {t('process.subtitle')}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-serif">
              {t('process.title')}
            </h1>
            <p className="text-slate-200 text-xl max-w-2xl font-light">
              {t('process.desc')}
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="space-y-16">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl font-bold">
                1
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 font-serif">
                  {t('process.step1.title')}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {t('process.step1.desc')}
                </p>
                <ul className="space-y-2 text-slate-500">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>{t('process.step1.li1')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>{t('process.step1.li2')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>{t('process.step1.li3')}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row gap-8 items-start relative">
              <div className="absolute left-8 top-16 bottom-[-64px] w-0.5 bg-blue-50 -z-10 hidden md:block"></div>
              <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg shadow-blue-600/30">
                2
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 font-serif">
                  {t('process.step2.title')}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {t('process.step2.desc')}
                </p>
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                  <h4 className="font-bold text-blue-800 text-sm uppercase mb-2">
                    {t('process.step2.sub')}
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                      <span>{t('process.step2.li1')}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                      <span>{t('process.step2.li2')}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                      <span>{t('process.step2.li3')}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                      <span>{t('process.step2.li4')}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-slate-100 text-slate-600 rounded-2xl flex items-center justify-center text-2xl font-bold">
                3
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 font-serif">
                  {t('process.step3.title')}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {t('process.step3.desc')}
                </p>
                <p className="text-slate-500 text-sm" dangerouslySetInnerHTML={{ __html: t('process.step3.note') }} />
              </div>
            </div>
          </div>

          <div className="mt-20 text-center">
            <button
              onClick={scrollToContact}
              className="bg-blue-600 text-white px-10 py-4 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/30"
            >
              {t('process.cta')}
            </button>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
