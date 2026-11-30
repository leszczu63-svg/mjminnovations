import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { ContactSection } from '@/app/components/ContactSection';
import { Bell, Car, Sparkles, Check } from 'lucide-react';

export const meta = () => {
  return [
    { title: "Wyposażenie Lobby Hotelowego i Salonów Aut | MJM Innovations" },
    {
      name: "description",
      content: `Buduj wizerunek Premium. Eleganckie Pokrowcomaty ze stali nierdzewnej dla hoteli 5* i salonów samochodowych. Ochrona tapicerki i dywanów.`
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://mjminnovations.eu/hotel" },
    { property: "og:title", content: "Wyposażenie Lobby Hotelowego i Salonów Aut | MJM Innovations" },
    {
      property: "og:description",
      content: "Buduj wizerunek Premium. Eleganckie Pokrowcomaty ze stali nierdzewnej dla hoteli 5* i salonów samochodowych. Ochrona tapicerki i dywanów."
    },
    { property: "og:image", content: "https://images.unsplash.com/photo-1585053401058-d14eefa0adff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwcmVjZXB0aW9uJTIwNSUyMHN0YXJ8ZW58MXx8fHwxNzcwMTIzOTc4fDA&ixlib=rb-4.1.0&q=80&w=1080" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Jak pokrowcomat wpływa na komfort gości hotelowych?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Gość wchodzący do hotelu nie musi martwić się o kapanie wody na swój bagaż czy ubranie. Otrzymanie estetycznego pokrowca buduje standard usług premium i dbałość o detale."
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
      href: "https://mjminnovations.eu/hotel",
    }
  ];
};

export default function HotelPage() {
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
      <section className="min-h-[60vh] md:min-h-[70vh] flex items-center relative bg-gradient-to-r from-teal-900 to-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585053401058-d14eefa0adff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwcmVjZXB0aW9uJTIwNSUyMHN0YXJ8ZW58MXx8fHwxNzcwMTIzOTc4fDA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-30"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 py-20">
          <div className="max-w-3xl">
            <span className="text-teal-300 font-bold uppercase tracking-widest text-xs mb-4 block">
              {t('hotel.subtitle')}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight font-serif">
              {t('hotel.title')}
            </h1>
            <p className="text-teal-100 text-lg md:text-xl mb-10 max-w-2xl font-light">
              {t('hotel.desc')}
            </p>
            <button
              onClick={scrollToContact}
              className="bg-white text-teal-900 px-8 py-4 rounded-full font-bold hover:bg-teal-50 transition shadow-lg"
            >
              {t('hotel.btn')}
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center hover:shadow-lg transition">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center text-teal-600 text-2xl shadow-sm mb-6">
                <Bell className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t('hotel.feat1.title')}</h3>
              <p className="text-slate-600 text-sm">{t('hotel.feat1.desc')}</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center hover:shadow-lg transition">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center text-teal-600 text-2xl shadow-sm mb-6">
                <Car className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t('hotel.feat2.title')}</h3>
              <p className="text-slate-600 text-sm">{t('hotel.feat2.desc')}</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center hover:shadow-lg transition">
              <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center text-teal-600 text-2xl shadow-sm mb-6">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t('hotel.feat3.title')}</h3>
              <p className="text-slate-600 text-sm">{t('hotel.feat3.desc')}</p>
            </div>
          </div>

          {/* Branding */}
          <div className="flex flex-col md:flex-row gap-12 items-center bg-teal-50 rounded-3xl p-8 md:p-12">
            <div className="md:w-1/2">
              <h3 className="text-2xl font-bold text-teal-900 mb-4 font-serif">
                {t('hotel.branding.head')}
              </h3>
              <p className="text-teal-800 mb-6">{t('hotel.branding.text')}</p>
              <ul className="space-y-2 text-teal-700 text-sm">
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  <span>{t('hotel.branding.li1')}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  <span>{t('hotel.branding.li2')}</span>
                </li>
              </ul>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="w-48 h-72 bg-white shadow-2xl rounded-lg border border-slate-200 relative overflow-hidden flex flex-col transform rotate-3 hover:rotate-0 transition duration-500">
                <div className="h-20 bg-slate-900 flex items-center justify-center text-white font-serif tracking-widest text-xs">
                  YOUR LOGO
                </div>
                <div className="flex-grow flex items-center justify-center text-slate-300 text-xs p-4 bg-slate-50 text-center">
                  {language === 'pl' ? 'Miejsce na Twój Brand' : 'Your Brand Here'}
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
