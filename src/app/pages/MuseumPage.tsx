import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { ContactSection } from '@/app/components/ContactSection';
import { Users, VolumeX, Box } from 'lucide-react';

export const meta = () => {
  return [
    { title: "Ochrona Zabytkowych Parkietów - Systemy dla Muzeów | MJM Innovations" },
    {
      name: "description",
      content: `Rozwiąż problem szatni i chroń eksponaty przed wilgocią. Cichy i estetyczny Pokrowcomat dla instytucji kultury.`
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://mjminnovations.eu/museum" },
    { property: "og:title", content: "Ochrona Zabytkowych Parkietów - Systemy dla Muzeów | MJM Innovations" },
    {
      property: "og:description",
      content: "Rozwiąż problem szatni i chroń eksponaty przed wilgocią. Cichy i estetyczny Pokrowcomat dla instytucji kultury"
    },
    { property: "og:image", content: "https://images.unsplash.com/photo-1766801848077-31bd1900efcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBtdXNldW0lMjBnYWxsZXJ5JTIwaW50ZXJpb3IlMjBlbXB0eXxlbnwxfHx8fDE3NzAxMjM5NzR8MA&ixlib=rb-4.1.0&q=80&w=1080" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Dlaczego ochrona przed wodą jest kluczowa w muzeach i galeriach sztuki?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Woda wnoszona na parasolach podnosi wilgotność, co jest szkodliwe dla dzieł sztuki. Nasze estetyczne aplikatory osłon pozwalają na bezpieczne zwiedzanie bez ryzyka naniesienia wilgoci do sal ekspozycyjnych."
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
      href: "https://mjminnovations.eu/museum",
    }
  ];
};

export default function MuseumPage() {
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
      <section className="min-h-[60vh] md:min-h-[70vh] flex items-center relative bg-gradient-to-r from-amber-900 to-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1766801848077-31bd1900efcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBtdXNldW0lMjBnYWxsZXJ5JTIwaW50ZXJpb3IlMjBlbXB0eXxlbnwxfHx8fDE3NzAxMjM5NzR8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-30"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 py-20">
          <div className="max-w-3xl">
            <span className="text-amber-400 font-bold uppercase tracking-widest text-xs mb-4 block">
              {t('museum.subtitle')}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight font-serif">
              {t('museum.title')}
            </h1>
            <p className="text-amber-100 text-lg md:text-xl mb-10 max-w-2xl font-light">
              {t('museum.desc')}
            </p>
            <button
              onClick={scrollToContact}
              className="bg-white text-amber-900 px-8 py-4 rounded-full font-bold hover:bg-amber-50 transition shadow-lg"
            >
              {t('museum.btn')}
            </button>
          </div>
        </div>
      </section>

      {/* Why Museums Choose MJM */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center font-serif">
            {t('museum.why.title')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-100 hover:bg-amber-50 transition">
              <Users className="w-8 h-8 text-amber-600 mb-4" />
              <h3 className="font-bold text-xl mb-3 text-slate-900">{t('museum.card1.title')}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t('museum.card1.desc')}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-100 hover:bg-amber-50 transition">
              <VolumeX className="w-8 h-8 text-amber-600 mb-4" />
              <h3 className="font-bold text-xl mb-3 text-slate-900">{t('museum.card2.title')}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t('museum.card2.desc')}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-100 hover:bg-amber-50 transition">
              <Box className="w-8 h-8 text-amber-600 mb-4" />
              <h3 className="font-bold text-xl mb-3 text-slate-900">{t('museum.card3.title')}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t('museum.card3.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
