import { Link } from 'react-router';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import logo from "@/assets/mjm-logo-light.svg"

export function Footer() {
  const { language } = useLanguage();
  const { t } = useTranslation(language);

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 border-t border-slate-800 text-sm">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="font-serif tracking-tighter mb-6">
              <img src={logo} className='max-h-12 md:max-h-16' />
            </div>
            <p className="max-w-xs text-slate-500">
              {t('footer.desc')}
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">{t('nav.solutions')}</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/office" className="hover:text-blue-400 transition">
                  {t('nav.solutions.office')}
                </Link>
              </li>
              <li>
                <Link to="/mall" className="hover:text-blue-400 transition">
                  {t('nav.solutions.mall')}
                </Link>
              </li>
              <li>
                <Link to="/museum" className="hover:text-blue-400 transition">
                  {t('nav.solutions.museum')}
                </Link>
              </li>
              <li>
                <Link to="/hotel" className="hover:text-blue-400 transition">
                  {t('nav.solutions.hotel')}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">{t('nav.company')}</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/process" className="hover:text-blue-400 transition">
                  {t('nav.methodology')}
                </Link>
              </li>
              <li>
                <Link to="/technology" className="hover:text-blue-400 transition">
                  {t('nav.technology')}
                </Link>
              </li>
              <li>
                <Link to="/polityka-prywatnosci" className="hover:text-blue-400 transition">
                  {t('footer.privacy')}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-4 text-center text-slate-600 text-xs">
          {t('footer.copyright')}
        </div>
      </div>
    </footer>
  );
}
