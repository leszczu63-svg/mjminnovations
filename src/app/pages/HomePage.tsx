import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { ContactSection } from '@/app/components/ContactSection';
import { Building2, ShoppingBag, Landmark, Hotel, Coins, Users, LandmarkIcon, Star, ArrowRight, Check } from 'lucide-react';
import technologyImg from "@/assets/devices.jpg"

export const meta = () => {
  return [
    { title: "MJM Innovations | Systemy ochrony wejść" },
    {
      name: "description",
      content: "System zabezpieczania mokrych parasoli. Zabezpiecz posadzki przed zniszczeniem i uniknij wypadków. Sprawdź ofertę dla biurowców i galerii."
    },
    {
      name: "keywords",
      content: "pokrowcomat, foliarka do parasoli, pakowarka parasoli, sucha podłoga, mokre parasole, stojak na parasole, zabezpieczenie posadzek, bhp wejście, umbrella wrapper"
    },
    // Open Graph
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://mjminnovations.eu/" },
    { property: "og:title", content: "MJM Innovations - Innowacje w Przestrzeniach Publicznych" },
    {
      property: "og:description",
      content: "Tworzymy niezawodne i nowoczesne rozwiązania dostosowane do rzeczywistych potrzeb rynku przestrzeni publicznych."
    },
    { property: "og:image", content: "https://mjminnovations.eu/og-pokrowcomat.png" },

    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { property: "twitter:url", content: "https://mjminnovations.eu/" },
    { name: "twitter:title", content: "MJM Innovations - Innowacje w Przestrzeniach Publicznych" },
    {
      name: "twitter:description",
      content: "Tworzymy niezawodne i nowoczesne rozwiązania dostosowane do rzeczywistych potrzeb rynku przestrzeni publicznych."
    },
    { name: "twitter:image", content: "https://mjminnovations.eu/og-pokrowcomat.png" },
    { name: "apple-mobile-web-app-title", content: "MJM Innovations" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "B2BBusiness",
        "name": "MJM Innovations",
        "image": "https://mjminnovations.eu/favicon.svg",
        "description": "Dostawca systemów zabezpieczającyh mokre parasole i ochrony posadzek dla obiektów komercyjnych.",
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "PL"
        },
        "priceRange": "$$",
        "offers": {
          "@type": "Offer",
          "priceCurrency": "PLN",
          "price": "0",
          "availability": "https://schema.org/InStock",
          "itemOffered": {
            "@type": "Product",
            "name": "System Sucha Podłoga - Pokrowcomat",
            "description": "Profesjonalna system zabezpieczający mokre parasole"
          }
        }
      }
    },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Dlaczego warto zainwestować w systemy ochrony wejść MJM Innovations?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nasze rozwiązania łączą dbałość o estetykę wnętrz z najwyższymi standardami bezpieczeństwa. Systemy takie jak pokrowcomaty eliminują ryzyko poślizgnięć, chronią kosztowne posadzki i budują profesjonalny wizerunek obiektu od samego progu."
            }
          },
          {
            "@type": "Question",
            "name": "Jak pokrowcomaty wpływają na oszczędności w obiekcie?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Zapobiegają wnoszeniu wody do wnętrza, co znacząco redukuje koszty serwisu sprzątającego w deszczowe dni oraz minimalizuje ryzyko wypłaty odszkodowań za wypadki na mokrej nawierzchni."
            }
          }
        ]
      }
    }
  ];
};

export const links = () => {
  return [
    {
      rel: "canonical",
      href: "https://mjminnovations.eu/",
    }
  ];
};


export default function HomePage() {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 relative z-10 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-[1.1] tracking-tight font-serif">
                {t('hero.title')}{' '}
                <span className="text-blue-600 relative inline-block">
                  {t('hero.title.highlight')}
                  <svg
                    className="absolute w-full h-3 -bottom-1 left-0 text-blue-100 -z-10"
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 5 Q 50 10 100 5"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                    />
                  </svg>
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0">
                {t('hero.desc')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => scrollToSection('kontakt')}
                  className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/20"
                >
                  {t('hero.btn.audit')}
                </button>
                <button
                  onClick={() => scrollToSection('home-technology')}
                  className="bg-transparent text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-semibold hover:bg-slate-50 hover:border-slate-300 transition"
                >
                  {t('hero.btn.solutions')}
                </button>
              </div>
            </div>
            <div className="lg:w-1/2 relative w-full">
              <div className="absolute -top-20 -right-20 w-[140%] h-[140%] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full blur-3xl opacity-60 -z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1749310726959-d8fccfef7ee4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb3Jwb3JhdGUlMjBvZmZpY2UlMjBsb2JieSUyMGludGVyaW9yfGVufDF8fHx8MTc3MDEyMzk1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern corporate office lobby"
                className="rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-white/50 object-cover h-[400px] md:h-[500px] w-full transform transition hover:scale-[1.01] duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sectors Navigation */}
      <section className="py-12 border-y border-slate-50 bg-slate-50/30">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-center text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-8">
            {t('sectors.title')}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto">
            <button
              onClick={() => navigate('/office')}
              className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:shadow-blue-900/5 transition cursor-pointer group border border-transparent hover:border-slate-100"
            >
              <Building2 className="w-8 h-8 text-slate-300 group-hover:text-blue-600 transition" />
              <span className="font-semibold text-slate-600 group-hover:text-slate-900 text-sm">
                {t('nav.solutions.office')}
              </span>
            </button>
            <button
              onClick={() => navigate('/mall')}
              className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:shadow-purple-900/5 transition cursor-pointer group border border-transparent hover:border-slate-100"
            >
              <ShoppingBag className="w-8 h-8 text-slate-300 group-hover:text-purple-600 transition" />
              <span className="font-semibold text-slate-600 group-hover:text-slate-900 text-sm">
                {t('nav.solutions.mall')}
              </span>
            </button>
            <button
              onClick={() => navigate('/museum')}
              className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:shadow-amber-900/5 transition cursor-pointer group border border-transparent hover:border-slate-100"
            >
              <Landmark className="w-8 h-8 text-slate-300 group-hover:text-amber-600 transition" />
              <span className="font-semibold text-slate-600 group-hover:text-slate-900 text-sm">
                {t('nav.solutions.museum')}
              </span>
            </button>
            <button
              onClick={() => navigate('/hotel')}
              className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-white hover:shadow-lg hover:shadow-teal-900/5 transition cursor-pointer group border border-transparent hover:border-slate-100"
            >
              <Hotel className="w-8 h-8 text-slate-300 group-hover:text-teal-600 transition" />
              <span className="font-semibold text-slate-600 group-hover:text-slate-900 text-sm">
                {t('nav.solutions.hotel')}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Diagnosis Section */}
      <section id="wyzwania" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-serif">
              {t('diagnosis.title')}
            </h2>
            <p className="text-lg text-slate-500">{t('diagnosis.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <button
              onClick={() => navigate('/office')}
              className="bg-white p-8 rounded-3xl cursor-pointer group relative overflow-hidden border border-slate-100 hover:shadow-lg transition"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-2xl -mr-16 -mt-16 transition group-hover:bg-blue-100"></div>
              <div className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm relative z-10 group-hover:scale-110 transition">
                <Coins className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 relative z-10">
                {t('diagnosis.card1.title')}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 relative z-10">
                {t('diagnosis.card1.desc')}
              </p>
              <span className="text-blue-600 font-bold text-xs uppercase tracking-wide flex items-center gap-2 group-hover:gap-3 transition-all">
                <span>{t('diagnosis.solution')}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              onClick={() => navigate('/mall')}
              className="bg-white p-8 rounded-3xl cursor-pointer group relative overflow-hidden border border-slate-100 hover:shadow-lg transition"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full blur-2xl -mr-16 -mt-16 transition group-hover:bg-purple-100"></div>
              <div className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm relative z-10 group-hover:scale-110 transition">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 relative z-10">
                {t('diagnosis.card2.title')}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 relative z-10">
                {t('diagnosis.card2.desc')}
              </p>
              <span className="text-purple-600 font-bold text-xs uppercase tracking-wide flex items-center gap-2 group-hover:gap-3 transition-all">
                <span>{t('diagnosis.solution')}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              onClick={() => navigate('/museum')}
              className="bg-white p-8 rounded-3xl cursor-pointer group relative overflow-hidden border border-slate-100 hover:shadow-lg transition"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-2xl -mr-16 -mt-16 transition group-hover:bg-amber-100"></div>
              <div className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm relative z-10 group-hover:scale-110 transition">
                <LandmarkIcon className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 relative z-10">
                {t('diagnosis.card3.title')}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 relative z-10">
                {t('diagnosis.card3.desc')}
              </p>
              <span className="text-amber-600 font-bold text-xs uppercase tracking-wide flex items-center gap-2 group-hover:gap-3 transition-all">
                <span>{t('diagnosis.solution')}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              onClick={() => navigate('/hotel')}
              className="bg-white p-8 rounded-3xl cursor-pointer group relative overflow-hidden border border-slate-100 hover:shadow-lg transition"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full blur-2xl -mr-16 -mt-16 transition group-hover:bg-teal-100"></div>
              <div className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm relative z-10 group-hover:scale-110 transition">
                <Star className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900 relative z-10">
                {t('diagnosis.card4.title')}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 relative z-10">
                {t('diagnosis.card4.desc')}
              </p>
              <span className="text-teal-600 font-bold text-xs uppercase tracking-wide flex items-center gap-2 group-hover:gap-3 transition-all">
                <span>{t('diagnosis.solution')}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Methodology Teaser */}
      <section id="home-methodology" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-4 block">
                {t('home.methodology.title')}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-serif">
                {t('home.methodology.heading')}
              </h2>
              <p className="text-slate-600 mb-8">
                {t('home.methodology.desc')}
              </p>
              <div className="flex gap-4 text-sm font-semibold text-slate-700 mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    1
                  </div>{' '}
                  {language === 'pl' ? 'Audyt' : 'Audit'}
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    2
                  </div>{' '}
                  {language === 'pl' ? 'Pilot' : 'Pilot'}
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    3
                  </div>{' '}
                  {language === 'pl' ? 'Wdrożenie' : 'Deployment'}
                </div>
              </div>
              <button
                onClick={() => navigate('/process')}
                className="bg-transparent text-slate-900 border border-slate-300 px-8 py-4 rounded-full font-semibold hover:bg-slate-100 transition"
              >
                {t('home.methodology.btn')}
              </button>
            </div>
            <div className="lg:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1758518726775-70e538b0d46e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc3MDEyMDkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Business meeting"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Technology Teaser */}
      <section id="home-technology" className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="lg:w-1/2">
              <span className="text-purple-600 font-bold uppercase tracking-widest text-xs mb-4 block">
                {t('home.technology.title')}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-serif">
                {t('home.technology.heading')}
              </h2>
              <p className="text-slate-600 mb-8">
                {t('home.technology.desc')}
              </p>
              <ul className="space-y-2 text-slate-600 mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>
                    <strong className="text-slate-800">Mechanic:</strong>{' '}
                    {language === 'pl' ? '0 prądu, pełna mobilność' : '0 power, full mobility'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-purple-500" />
                  <span>
                    <strong className="text-slate-800">Digital:</strong>{' '}
                    {language === 'pl' ? 'Reklama na ekranie 26"' : 'Advertising on 26" screen'}
                  </span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/technology')}
                className="bg-transparent text-purple-700 border border-purple-200 px-8 py-4 rounded-full font-semibold hover:bg-purple-50 transition"
              >
                {t('home.technology.btn')}
              </button>
            </div>
            <div className="lg:w-1/2">
              <img
                src={technologyImg}
                alt="Technology"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2 block">
              {t('faq.subtitle')}
            </span>
            <h2 className="text-3xl font-bold text-slate-900 font-serif">{t('faq.title')}</h2>
          </div>
          <div className="space-y-4">
            <details className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group">
              <summary className="font-bold cursor-pointer flex justify-between items-center text-slate-800 text-lg">
                <span>{t('faq.q1')}</span>
                <span className="bg-slate-50 rounded-full w-8 h-8 flex items-center justify-center group-open:rotate-180 transition border border-slate-100">
                  <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {t('faq.a1')}
              </p>
            </details>

            <details className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group">
              <summary className="font-bold cursor-pointer flex justify-between items-center text-slate-800 text-lg">
                <span>{t('faq.q2')}</span>
                <span className="bg-slate-50 rounded-full w-8 h-8 flex items-center justify-center group-open:rotate-180 transition border border-slate-100">
                  <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {t('faq.a2')}
              </p>
            </details>

            <details className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group">
              <summary className="font-bold cursor-pointer flex justify-between items-center text-slate-800 text-lg">
                <span>{t('faq.q3')}</span>
                <span className="bg-slate-50 rounded-full w-8 h-8 flex items-center justify-center group-open:rotate-180 transition border border-slate-100">
                  <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {t('faq.a3')}
              </p>
            </details>

            <details className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group">
              <summary className="font-bold cursor-pointer flex justify-between items-center text-slate-800 text-lg">
                <span>{t('faq.q4')}</span>
                <span className="bg-slate-50 rounded-full w-8 h-8 flex items-center justify-center group-open:rotate-180 transition border border-slate-100">
                  <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {t('faq.a4')}
              </p>
            </details>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
