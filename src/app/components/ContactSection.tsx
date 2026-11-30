import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { Umbrella, Droplets } from 'lucide-react';
import { toast } from 'sonner';

export function ContactSection() {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ ...formData })
    try {
      const response = await fetch("/.netlify/functions/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData }),
      });

      const result = await response.json();
      console.log("🚀 ~ handleSubmit ~ result:", result)

      if (!response.ok) {
        // setStatus("error");
        // setErrorMessage(result.error || "Wystąpił błąd podczas wysyłania");
        toast.error(
          language === 'pl'
            ? 'Coś poszło nie tak, spróbuj ponownie'
            : 'Something went wrong, please try again.'
        );
        return;
      }

      // setStatus("success");
      // setEmail("");
      // setPhone("");
      // setTopic("");
    } catch (err) {
      // setStatus("error");
      // setErrorMessage("Wystąpił nieoczekiwany błąd");
      console.error(err);
    }
    toast.success(
      language === 'pl'
        ? 'Dziękujemy! Twój opiekun oddzwoni w ciągu doby.'
        : 'Thank you! Your representative will call you.'
    );
    setFormData({ name: '', email: '', phone: '' });
  };

  return (
    <section id="kontakt" className="py-24 bg-blue-600 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <Umbrella className="text-[15rem] absolute -top-20 -left-20 text-white rotate-12" />
        <Droplets className="text-[10rem] absolute bottom-10 right-10 text-white" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-serif">
            {t('contact.title')}
          </h2>
          <p className="text-blue-100 text-lg md:text-xl">
            {t('contact.desc')}
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-xl mx-auto text-left">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                {t('form.name')}
              </label>
              <input
                type="text"
                value={formData.name}
                required
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition font-medium"
                placeholder={language === 'pl' ? 'Jan Kowalski' : 'John Smith'}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                {t('form.email')}
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition font-medium"
                placeholder={language === 'pl' ? 'jan.kowalski@firma.pl' : 'john.smith@company.com'}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                {t('form.phone')}
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none transition font-medium"
                placeholder="+48 ..."
              />
            </div>
            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 text-lg rounded-full font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-600/30"
              >
                {t('form.submit')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
