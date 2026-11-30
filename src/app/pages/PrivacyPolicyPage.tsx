import { useEffect, useRef, type ReactNode } from 'react';
import { ContactSection } from '@/app/components/ContactSection';

const EMAIL = 'marcin.leszczynski@mjminnovations.eu';
const TITLE = 'Polityka prywatności | MJM Innovations';
const DESCRIPTION =
  'Jak MJM Innovations przetwarza dane osobowe: cele, podstawy prawne, okres przechowywania, dostawcy, Twoje prawa i pliki cookies.';
const URL = 'https://mjminnovations.eu/polityka-prywatnosci';

// Identyfikator Cookiebota z kontenera GTM-KH8D567X, który uruchamia baner.
const COOKIEBOT_ID = '0fb63322-421f-4bae-b9ba-107b18a664cd';

export const meta = () => {
  return [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { property: "og:type", content: "website" },
    { property: "og:url", content: URL },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:image", content: "https://mjminnovations.eu/og-pokrowcomat.png" },
  ];
};

export const links = () => {
  return [{ rel: "canonical", href: URL }];
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900 font-serif">{title}</h2>
      {children}
    </section>
  );
}

function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2 marker:text-blue-600">{children}</ul>;
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-blue-50 text-slate-900">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="p-4 font-bold">{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-slate-200 align-top">
              {row.map((cell, i) => (
                <td key={i} className="p-4">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EmailLink() {
  return (
    <a href={`mailto:${EMAIL}`} className="text-blue-600 hover:underline break-words">
      {EMAIL}
    </a>
  );
}

// cd.js wstawia deklarację obok własnego znacznika <script>, dlatego dodajemy go
// po hydratacji i tylko raz (StrictMode uruchamia efekt dwukrotnie).
function CookieDeclaration() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container || container.childElementCount > 0) return;
    const script = document.createElement('script');
    script.id = 'CookieDeclaration';
    script.src = `https://consent.cookiebot.eu/${COOKIEBOT_ID}/cd.js`;
    script.async = true;
    script.dataset.culture = 'pl';
    container.appendChild(script);
  }, []);

  return <div ref={ref} className="overflow-x-auto text-sm" />;
}

// Treść prawna jest tylko po polsku, niezależnie od wybranego języka strony.
export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <div lang="pl">
        <section className="bg-gradient-to-r from-slate-900 to-slate-800">
          <div className="container mx-auto px-4 md:px-6 py-20">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 font-serif">
                Polityka prywatności MJM Innovations
              </h1>
              <p className="text-slate-200 text-lg font-light">
                Ta polityka opisuje, jak MJM Innovations przetwarza dane osób, z którymi się
                kontaktuje lub które kontaktują się z MJM. Dotyczy głównie danych służbowych
                przedstawicieli firm (hoteli, klinik, biurowców i innych obiektów), do których
                kierujemy ofertę dyspenserów do pakowania parasoli.
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 md:px-6 py-20">
          <div className="max-w-3xl mx-auto space-y-12 text-slate-600 leading-relaxed">
            <Section title="1. Administrator danych">
              <p>
                Administratorem danych jest Marcin Leszczyński, prowadzący działalność
                nierejestrowaną pod nazwą MJM Innovations, ul. Nawrot 21, 90-061 Łódź.
              </p>
              <p>Kontakt w sprawach danych osobowych: <EmailLink />.</p>
            </Section>

            <Section title="2. Jakie dane przetwarzamy i skąd je mamy">
              <p>Przetwarzamy wyłącznie dane służbowe:</p>
              <List>
                <li>imię i nazwisko,</li>
                <li>stanowisko i nazwę firmy,</li>
                <li>służbowy adres e-mail i numer telefonu,</li>
                <li>treść korespondencji z nami.</li>
              </List>
              <p>
                Dane otrzymujemy bezpośrednio od Ciebie (gdy do nas piszesz lub dzwonisz) albo z
                publicznie dostępnych źródeł: stron internetowych firm, Krajowego Rejestru
                Sądowego, publikacji prasowych i publicznych profili zawodowych, np. na LinkedIn.
                Przy każdym kontakcie zapisujemy, skąd pochodzą dane.
              </p>
            </Section>

            <Section title="3. Cele i podstawy prawne">
              <Table
                head={['Cel', 'Podstawa prawna (RODO)']}
                rows={[
                  ['Kontakt z firmami i przedstawianie naszej oferty', 'art. 6 ust. 1 lit. f, czyli nasz prawnie uzasadniony interes w promowaniu własnych usług'],
                  ['Odpowiadanie na zapytania i przygotowanie oferty', 'art. 6 ust. 1 lit. b, czyli działania przed zawarciem umowy'],
                  ['Realizacja umowy, w tym test urządzenia u klienta', 'art. 6 ust. 1 lit. b'],
                  ['Ewidencja przychodów i obowiązki podatkowe', 'art. 6 ust. 1 lit. c, czyli obowiązek prawny'],
                  ['Ustalenie, dochodzenie lub obrona roszczeń', 'art. 6 ust. 1 lit. f'],
                ]}
              />
              <p>
                Podanie danych jest dobrowolne. Bez nich nie możemy jednak odpowiedzieć na
                zapytanie ani zawrzeć umowy.
              </p>
            </Section>

            <Section title="4. Jak długo przechowujemy dane">
              <List>
                <li>Dane kontaktu, który nie odpowiedział na naszą wiadomość: do 12 miesięcy od ostatniego kontaktu.</li>
                <li>
                  Jeśli zgłosisz sprzeciw lub poprosisz o niekontaktowanie się: przechowujemy tylko
                  adres e-mail na liście wykluczeń, wyłącznie po to, by nie napisać do Ciebie
                  ponownie.
                </li>
                <li>Dane klientów i dokumenty rozliczeń: przez 5 lat od końca roku, w którym powstał obowiązek podatkowy.</li>
                <li>Dane potrzebne do roszczeń: do upływu terminu ich przedawnienia.</li>
              </List>
            </Section>

            <Section title="5. Komu przekazujemy dane">
              <p>
                Nie sprzedajemy danych. Korzystamy z dostawców usług IT, którzy przetwarzają dane w
                naszym imieniu i na podstawie umów powierzenia (zwykle zawartych w ich warunkach
                korzystania z usługi):
              </p>
              <Table
                head={['Dostawca', 'Do czego']}
                rows={[
                  ['Zoho Corporation', 'poczta e-mail'],
                  ['Supabase', 'baza kontaktów i historii rozmów (serwery w UE, Frankfurt)'],
                  ['Google', 'przechowywanie ofert i dokumentów'],
                  ['Netlify', 'hosting strony internetowej'],
                  ['GitHub', 'uruchamianie automatycznych zadań'],
                  ['Anthropic', 'narzędzia sztucznej inteligencji do przygotowania tekstów'],
                ]}
              />
              <p>
                Część tych dostawców ma siedzibę w USA. Dane mogą być przekazywane poza Europejski
                Obszar Gospodarczy na podstawie decyzji Komisji Europejskiej (EU-US Data Privacy
                Framework) lub standardowych klauzul umownych. Kopię zabezpieczeń możesz otrzymać
                na prośbę.
              </p>
            </Section>

            <Section title="6. Narzędzia sztucznej inteligencji">
              <p>
                Korzystamy z narzędzi AI do wyszukiwania firm z naszej branży docelowej i do
                przygotowania szkiców wiadomości oraz ofert. Każdą wiadomość i ofertę przed
                wysłaniem czyta i zatwierdza człowiek. Nie podejmujemy wobec Ciebie decyzji
                opartych wyłącznie na zautomatyzowanym przetwarzaniu, które wywoływałyby skutki
                prawne (art. 22 RODO).
              </p>
            </Section>

            <Section title="7. Twoje prawa">
              <p>Masz prawo do:</p>
              <List>
                <li>dostępu do swoich danych i otrzymania ich kopii,</li>
                <li>sprostowania danych,</li>
                <li>usunięcia danych,</li>
                <li>ograniczenia przetwarzania,</li>
                <li>przeniesienia danych, gdy przetwarzamy je na podstawie umowy,</li>
                <li>
                  <strong className="text-slate-900">sprzeciwu</strong> wobec przetwarzania
                  opartego na naszym uzasadnionym interesie. Jeśli sprzeciw dotyczy kontaktu w
                  celach marketingowych, przestaniemy się z Tobą kontaktować bez dalszych pytań.
                </li>
              </List>
              <p>
                Aby skorzystać z tych praw, napisz na <EmailLink /> albo odpowiedz „NIE” na dowolną
                naszą wiadomość. Odpowiemy w ciągu miesiąca.
              </p>
            </Section>

            <Section title="8. Skarga">
              <p>
                Możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2,
                00-193 Warszawa), jeśli uważasz, że przetwarzamy Twoje dane niezgodnie z prawem.
              </p>
            </Section>

            <Section title="9. Pliki cookies">
              <p>
                Strona używa plików cookies i podobnych technologii, np. pamięci lokalnej
                przeglądarki. Zgodami zarządza baner Cookiebot, a narzędzia Cookiebot, Google
                Analytics 4 i HubSpot uruchamiamy przez Google Tag Manager. W banerze możesz
                wybrać kategorie: niezbędne, preferencje, statystyka i marketing.
              </p>
              <List>
                <li>
                  <strong className="text-slate-900">Cookiebot</strong> zapamiętuje Twój wybór w
                  banerze (CookieConsent).
                </li>
                <li>
                  <strong className="text-slate-900">Google Analytics 4</strong> mierzy ruch na
                  stronie. Pliki _ga i _ga_SGG03ZHPYW zapisuje dopiero po Twojej zgodzie. Bez zgody
                  wysyła do Google ograniczone sygnały o wizycie, bez zapisywania tych plików.
                </li>
                <li>
                  <strong className="text-slate-900">HubSpot</strong> analizuje wizyty na stronie
                  (__hstc, hubspotutk, __hssrc, __hssc). Uruchamia się przy wejściu na stronę.
                  Serwisy HubSpot zapisują też pliki __cf_bm.
                </li>
                <li>
                  <strong className="text-slate-900">Google Tag Manager</strong> może po Twojej
                  zgodzie zapisać w pamięci lokalnej wpis _gcl_ls, który służy do pomiaru
                  skuteczności reklam.
                </li>
                <li>
                  <strong className="text-slate-900">Ustawienie języka</strong> strony
                  przechowujemy w pamięci lokalnej przeglądarki (mjm_lang).
                </li>
              </List>
              <p>
                W deklaracji poniżej możesz sprawdzić szczegóły oraz zmienić lub wycofać zgodę.
                Pliki cookies możesz też usunąć lub zablokować w ustawieniach przeglądarki.
              </p>
              <CookieDeclaration />
            </Section>

            <Section title="10. Zmiany polityki">
              <p>
                Politykę aktualizujemy, gdy zmieniają się narzędzia lub sposób przetwarzania
                danych. Aktualna wersja jest zawsze dostępna na tej stronie.
              </p>
              <p className="font-semibold text-slate-900">Obowiązuje od: 30 listopada 2026 r.</p>
            </Section>
          </div>
        </div>
      </div>

      <ContactSection />
    </div>
  );
}
