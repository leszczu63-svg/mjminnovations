import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { ContactSection } from '@/app/components/ContactSection';
import { AlertTriangle, Tv } from 'lucide-react';

export const meta = () => {
  return [
    { title: "Pokrowcomat z Ekranem Reklamowym dla Galerii | MJM Innovations" },
    {
      name: "description",
      content: `Zwiększ bezpieczeństwo przy wejściach obrotowych i zarabiaj na reklamach. Pokrowcomat z ekranem LCD 26 cali.`
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://mjminnovations.eu/mall" },
    { property: "og:title", content: "Pokrowcomat z Ekranem Reklamowym dla Galerii | MJM Innovations" },
    {
      property: "og:description",
      content: "Zwiększ bezpieczeństwo przy wejściach obrotowych i zarabiaj na reklamach. Pokrowcomat z ekranem LCD 26 cali."
    },
    { property: "og:image", content: "https://images.unsplash.com/photo-1767602201357-87335f564ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzaG9wcGluZyUyMG1hbGwlMjBhdHJpdW0lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzAxMjM5NzF8MA&ixlib=rb-4.1.0&q=80&w=1080" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Czy systemy MJM Innovations sprawdzą się przy bardzo dużym natężeniu ruchu?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Tak, nasze pokrowcomaty są zaprojektowane do pracy w centrach handlowych, gdzie w krótkim czasie muszą obsłużyć tysiące klientów, chroniąc pasma komunikacyjne przed śliskimi plamami wody."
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
      href: "https://mjminnovations.eu/mall",
    }
  ];
};

export default function MallPage() {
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
      <section className="min-h-[60vh] md:min-h-[70vh] flex items-center relative bg-gradient-to-r from-purple-900 to-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1767602201357-87335f564ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzaG9wcGluZyUyMG1hbGwlMjBhdHJpdW0lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzAxMjM5NzF8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-30"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 py-20">
          <div className="max-w-3xl">
            <span className="text-purple-400 font-bold uppercase tracking-widest text-xs mb-4 block">
              {t('mall.subtitle')}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight font-serif">
              {t('mall.title')}
            </h1>
            <p className="text-purple-100 text-lg md:text-xl mb-10 max-w-2xl font-light" dangerouslySetInnerHTML={{ __html: t('mall.desc') }} />
            <button
              onClick={scrollToContact}
              className="bg-white text-purple-900 px-8 py-4 rounded-full font-bold hover:bg-purple-50 transition shadow-lg"
            >
              {t('mall.btn')}
            </button>
          </div>
        </div>
      </section>

      {/* Risk & Ads Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6 font-serif">
                {t('mall.risk.title')}
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                {t('mall.risk.desc')}
              </p>

              <div className="flex gap-4 mb-8">
                <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex-1">
                  <AlertTriangle className="w-8 h-8 text-red-500 mb-2" />
                  <div className="font-bold text-slate-900 text-sm">{t('mall.risk.slip')}</div>
                  <div className="text-xs text-slate-500">
                    {language === 'pl' ? 'Główna przyczyna pozwów' : 'Main cause of lawsuits'}
                  </div>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 flex-1">
                  <Tv className="w-8 h-8 text-purple-500 mb-2" />
                  <div className="font-bold text-slate-900 text-sm">{t('mall.risk.ads')}</div>
                  <div className="text-xs text-slate-500">
                    {language === 'pl' ? 'Zmień koszt w zysk' : 'Turn cost into profit'}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl flex flex-col justify-center text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600 rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
              <h3 className="text-2xl font-bold mb-8 relative z-10 font-serif">
                {t('mall.sim.title')}
              </h3>
              <div className="grid grid-cols-2 gap-4 md:gap-6 mb-8 relative z-10">
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                  <div className="text-xs text-slate-400 mb-1">{t('mall.sim.cost')}</div>
                  <div className="text-xl md:text-2xl font-bold text-green-400">
                    {t('mall.sim.cost.val')}
                  </div>
                  <div className="text-[10px] text-slate-400">{t('mall.sim.perday')}</div>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                  <div className="text-xs text-slate-400 mb-1">{t('mall.sim.tenants')}</div>
                  <div className="text-xl md:text-2xl font-bold text-white">x 10</div>
                </div>
              </div>
              <div className="border-t border-slate-700 pt-6">
                <div className="text-xs text-slate-400 uppercase tracking-widest mb-2">
                  {t('mall.sim.potential')}
                </div>
                <div className="text-3xl font-bold text-purple-400">15 000 PLN</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
