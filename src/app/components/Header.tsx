import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { Menu, X, ChevronDown, Building2, ShoppingBag, Landmark, Hotel } from 'lucide-react';
import logo from "@/assets/mjm-logo.svg"

export function Header() {
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation(language);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  const scrollToContact = () => {
    const contactSection = document.getElementById('kontakt');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  const toggleSolutions = () => setSolutionsOpen(!solutionsOpen);
  const closeSolutions = () => setSolutionsOpen(false);

  return (
    <header className="fixed w-full bg-white/90 backdrop-blur-xl shadow-[0_1px_3px_0_rgba(0,0,0,0.05)] z-50 border-b border-slate-100/50">
      <div className="container mx-auto px-4 md:px-6 h-20 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center group">
          <img src={logo} className='max-h-12 md:max-h-16'/>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-8 text-[0.93rem] font-medium text-slate-600 items-center">
          
          {/* Solutions Dropdown */}
          <div className="relative h-full flex items-center">
            <button 
              onClick={toggleSolutions}
              className={`cursor-pointer hover:text-blue-600 transition duration-200 flex items-center gap-1.5 py-4 ${solutionsOpen ? 'text-blue-600' : ''}`}
            >
              <span>{t('nav.solutions')}</span>
              <ChevronDown className={`w-3 h-3 opacity-50 transition-transform ${solutionsOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {solutionsOpen && (
              <>
                <div className="fixed inset-0 z-10 bg-transparent" onClick={closeSolutions}></div>
                <div className="absolute z-20 top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-100 ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-200 origin-top">
                  <div className="p-2">
                    <Link
                      to="/office"
                      onClick={closeSolutions}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 rounded-xl transition group/item block"
                    >
                      <div className="flex items-center gap-3">
                        <Building2 className="w-5 h-5 text-blue-600" />
                        <div>
                          <div className="font-bold text-slate-800 group-hover/item:text-blue-600">
                            {t('nav.solutions.office')}
                          </div>
                          <div className="text-xs text-slate-500 font-normal">
                            {t('nav.solutions.office.desc')}
                          </div>
                        </div>
                      </div>
                    </Link>
                    <Link
                      to="/mall"
                      onClick={closeSolutions}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 rounded-xl transition group/item block"
                    >
                      <div className="flex items-center gap-3">
                        <ShoppingBag className="w-5 h-5 text-purple-600" />
                        <div>
                          <div className="font-bold text-slate-800 group-hover/item:text-purple-600">
                            {t('nav.solutions.mall')}
                          </div>
                          <div className="text-xs text-slate-500 font-normal">
                            {t('nav.solutions.mall.desc')}
                          </div>
                        </div>
                      </div>
                    </Link>
                    <Link
                      to="/museum"
                      onClick={closeSolutions}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 rounded-xl transition group/item block"
                    >
                      <div className="flex items-center gap-3">
                        <Landmark className="w-5 h-5 text-amber-600" />
                        <div>
                          <div className="font-bold text-slate-800 group-hover/item:text-amber-600">
                            {t('nav.solutions.museum')}
                          </div>
                          <div className="text-xs text-slate-500 font-normal">
                            {t('nav.solutions.museum.desc')}
                          </div>
                        </div>
                      </div>
                    </Link>
                    <Link
                      to="/hotel"
                      onClick={closeSolutions}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 rounded-xl transition group/item block"
                    >
                      <div className="flex items-center gap-3">
                        <Hotel className="w-5 h-5 text-teal-600" />
                        <div>
                          <div className="font-bold text-slate-800 group-hover/item:text-teal-600">
                            {t('nav.solutions.hotel')}
                          </div>
                          <div className="text-xs text-slate-500 font-normal">
                            {t('nav.solutions.hotel.desc')}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>

          <Link to="/process" className="hover:text-blue-600 transition duration-200">
            {t('nav.methodology')}
          </Link>
          <Link to="/technology" className="hover:text-blue-600 transition duration-200">
            {t('nav.technology')}
          </Link>
          <button
            onClick={scrollToContact}
            className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition shadow-lg shadow-slate-900/10 cursor-pointer"
          >
            {t('nav.contact')}
          </button>

          {/* Language Switcher */}
          <div className="flex items-center gap-2 pl-4 border-l border-slate-200 ml-2">
            <button
              onClick={() => setLanguage('pl')}
              className={`text-sm transition cursor-pointer ${
                language === 'pl'
                  ? 'font-bold text-blue-600 underline underline-offset-4'
                  : 'font-medium text-slate-400 hover:text-slate-900'
              }`}
            >
              PL
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => setLanguage('en')}
              className={`text-sm transition cursor-pointer ${
                language === 'en'
                  ? 'font-bold text-blue-600 underline underline-offset-4'
                  : 'font-medium text-slate-400 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-slate-800 text-2xl p-2"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 p-6 shadow-2xl absolute w-full top-20 left-0 z-40 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="space-y-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-3 font-bold text-lg border-b border-slate-100"
            >
              {t('nav.home')}
            </Link>

            <div className="space-y-3 pl-2">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">
                {t('nav.solutions')}
              </p>
              <Link
                to="/office"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left py-2 text-slate-600 hover:text-blue-600"
              >
                {t('nav.solutions.office')}
              </Link>
              <Link
                to="/mall"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left py-2 text-slate-600 hover:text-purple-600"
              >
                {t('nav.solutions.mall')}
              </Link>
              <Link
                to="/museum"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left py-2 text-slate-600 hover:text-amber-600"
              >
                {t('nav.solutions.museum')}
              </Link>
              <Link
                to="/hotel"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left py-2 text-slate-600 hover:text-teal-600"
              >
                {t('nav.solutions.hotel')}
              </Link>
            </div>

            <div className="space-y-3 pl-2 border-t border-slate-100 pt-3">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">
                {t('nav.company')}
              </p>
              <Link
                to="/process"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left py-2 text-slate-600 hover:text-blue-600"
              >
                {t('nav.methodology')}
              </Link>
              <Link
                to="/technology"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-left py-2 text-slate-600 hover:text-blue-600"
              >
                {t('nav.technology')}
              </Link>
            </div>

            <div className="flex items-center gap-4 py-4 justify-center border-t border-slate-100 mt-2">
              <button
                onClick={() => setLanguage('pl')}
                className={`text-lg ${
                  language === 'pl'
                    ? 'font-bold text-blue-600 underline underline-offset-4'
                    : 'font-medium text-slate-400'
                }`}
              >
                Polski
              </button>
              <span className="text-slate-300">|</span>
              <button
                onClick={() => setLanguage('en')}
                className={`text-lg ${
                  language === 'en'
                    ? 'font-bold text-blue-600 underline underline-offset-4'
                    : 'font-medium text-slate-400'
                }`}
              >
                English
              </button>
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToContact}
                className="w-full bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/30 text-center"
              >
                {t('nav.contact_audit')}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
