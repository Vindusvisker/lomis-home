import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookiepolicy | Lomis',
  description: 'Informasjon om hvordan Lomis bruker cookies og sporingsteknologi - fullstendig cookiepolicy og personvernhensyn',
}

export default function CookiesPage() {
  return (
    <div className="container py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Cookiepolicy</h1>
        <p className="text-muted-foreground mb-8">Sist oppdatert: {new Date().toLocaleDateString('nb-NO')}</p>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Innledning og omfang</h2>
            <p>
              Denne cookiepolicyen forklarer hvordan <strong>Ruud Digital Solutions</strong> (org.nr. 932 375 311), som
              driver under merkenavnet <strong>Lomis</strong>, bruker cookies og lignende sporingsteknologier på vår
              nettside <a href="https://lomis.no" className="text-primary hover:underline">lomis.no</a> og relaterte tjenester.
            </p>
            <p className="mt-4">
              Denne policyen skal leses sammen med vår{' '}
              <a href="/privacy" className="text-primary hover:underline">personvernerklæring</a>, som gir mer informasjon
              om hvordan vi behandler dine personopplysninger generelt. Ved å fortsette å bruke vår nettside aksepterer du
              bruk av cookies i samsvar med denne policyen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Hva er cookies og sporingsteknologi?</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">2.1 Cookies</h3>
            <p>
              Cookies er små tekstfiler som lagres på din enhet (datamaskin, nettbrett eller mobiltelefon) når du besøker
              en nettside. Cookies gjør det mulig for nettsiden å gjenkjenne din enhet, huske informasjon om ditt besøk,
              og forbedre din opplevelse ved fremtidige besøk.
            </p>
            <p className="mt-4">Cookies kan være:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>
                <strong>Session cookies (øktkapsler):</strong> Midlertidige cookies som slettes automatisk når du lukker
                nettleseren. Brukes for å opprettholde din økt og sikre funksjonalitet under besøket.
              </li>
              <li>
                <strong>Persistent cookies (varige cookies):</strong> Cookies som forblir på enheten din i en definert
                tidsperiode (dager, måneder eller år) etter at nettleseren lukkes. Brukes for å huske preferanser og
                innstillinger mellom besøk.
              </li>
              <li>
                <strong>First-party cookies:</strong> Satt direkte av nettsiden du besøker (lomis.no).
              </li>
              <li>
                <strong>Third-party cookies:</strong> Satt av eksterne tjenester og partnere (f.eks. analyseverktøy,
                sosiale medier, annonsenettverk).
              </li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">2.2 Annen sporingsteknologi</h3>
            <p>I tillegg til cookies kan vi bruke lignende teknologier som:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>
                <strong>Web beacons (pikseltagg):</strong> Små usynlige bilder som brukes for å spore brukeradferd og
                måle effektiviteten av markedsføringskampanjer.
              </li>
              <li>
                <strong>Local Storage og Session Storage:</strong> HTML5-baserte lagringsmekanismer som kan lagre større
                mengder data lokalt i nettleseren.
              </li>
              <li>
                <strong>Server logs:</strong> Automatisk innsamling av teknisk informasjon (IP-adresse, nettlesertype,
                tidsstempler) i serverlogger.
              </li>
              <li>
                <strong>Fingerprinting:</strong> Teknikker for å identifisere enheter basert på unike kombinasjoner av
                nettleser- og enhetsegenskaper (brukes kun når nødvendig for sikkerhet).
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Hvorfor bruker vi cookies?</h2>
            <p>
              Vi bruker cookies og sporingsteknologi for å levere, forbedre og beskytte våre tjenester. Spesifikt bruker vi
              cookies for å:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Sikre funksjonalitet:</strong> Gjøre det mulig for deg å navigere på nettsiden og bruke funksjoner som innlogging, kontaktskjemaer og navigasjon</li>
              <li><strong>Huske preferanser:</strong> Lagre dine valg som språk, mørk modus, skriftstørrelse og andre innstillinger</li>
              <li><strong>Autentisering og sikkerhet:</strong> Verifisere din identitet, opprettholde påloggingsøkter og beskytte mot svindel og misbruk</li>
              <li><strong>Ytelse og optimalisering:</strong> Måle nettsideytelse, lastetider og oppdage tekniske problemer</li>
              <li><strong>Analyse og statistikk:</strong> Forstå hvordan besøkende bruker nettsiden, hvilke sider som er mest populære, og hvordan vi kan forbedre opplevelsen</li>
              <li><strong>Markedsføring (hvis aktivert):</strong> Vise relevante annonser basert på dine interesser og måle effektiviteten av kampanjer</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Hvilke cookies bruker vi?</h2>
            <p>
              Vi kategoriserer våre cookies i følgende typer. Nedenfor finner du detaljert informasjon om hver kategori:
            </p>

            <div className="space-y-6 mt-6">
              <div className="border-l-4 border-green-600 pl-6 py-4 bg-green-50 dark:bg-green-950">
                <h3 className="text-xl font-semibold mb-3">4.1 Strengt nødvendige cookies</h3>
                <p className="mb-3">
                  <strong>Formål:</strong> Disse cookies er essensielle for at nettsiden skal fungere. De kan ikke
                  deaktiveres uten at det påvirker grunnleggende funksjonalitet.
                </p>
                <p className="mb-3">
                  <strong>Rettslig grunnlag:</strong> Legitim interesse (GDPR art. 6.1.f) - Nødvendige for å levere
                  tjenesten du har forespurt.
                </p>
                <p className="mb-2"><strong>Eksempler:</strong></p>
                <ul className="list-disc pl-6 space-y-1 text-sm">
                  <li>Sesjons-ID for innloggede brukere</li>
                  <li>Sikkerhetstokens for skjemainnsending (CSRF-beskyttelse)</li>
                  <li>Last balancering for serverdistribusjon</li>
                  <li>Cookie-samtykkepreferanser (husk ditt valg om cookies)</li>
                </ul>
                <p className="mt-3 text-sm">
                  <strong>Varighet:</strong> Sesjon (slettes ved lukking av nettleser) eller opptil 1 år
                  <br />
                  <strong>Kan deaktiveres:</strong> Nei (nettsiden vil ikke fungere korrekt)
                </p>
              </div>

              <div className="border-l-4 border-blue-600 pl-6 py-4 bg-blue-50 dark:bg-blue-950">
                <h3 className="text-xl font-semibold mb-3">4.2 Funksjonelle cookies</h3>
                <p className="mb-3">
                  <strong>Formål:</strong> Forbedre brukeropplevelsen ved å huske dine valg og preferanser.
                </p>
                <p className="mb-3">
                  <strong>Rettslig grunnlag:</strong> Samtykke (GDPR art. 6.1.a) eller legitim interesse (GDPR art. 6.1.f).
                </p>
                <p className="mb-2"><strong>Eksempler:</strong></p>
                <ul className="list-disc pl-6 space-y-1 text-sm">
                  <li>Språkvalg (norsk, engelsk, etc.)</li>
                  <li>Mørk modus / lys modus preferanse</li>
                  <li>Skriftstørrelse og tilgjengelighetsinnstillinger</li>
                  <li>Volum og avspillingsinnstillinger for video</li>
                  <li>Tidligere søk eller kontaktinformasjon (auto-fill)</li>
                </ul>
                <p className="mt-3 text-sm">
                  <strong>Varighet:</strong> Opptil 2 år
                  <br />
                  <strong>Kan deaktiveres:</strong> Ja (preferanser vil ikke bli husket)
                </p>
              </div>

              <div className="border-l-4 border-purple-600 pl-6 py-4 bg-purple-50 dark:bg-purple-950">
                <h3 className="text-xl font-semibold mb-3">4.3 Analyse- og ytelsescookies</h3>
                <p className="mb-3">
                  <strong>Formål:</strong> Hjelpe oss forstå hvordan besøkende bruker nettsiden, slik at vi kan forbedre
                  innhold, design og funksjonalitet.
                </p>
                <p className="mb-3">
                  <strong>Rettslig grunnlag:</strong> Samtykke (GDPR art. 6.1.a) hvis personidentifiserende, legitim
                  interesse hvis anonymisert.
                </p>

                <div className="bg-white dark:bg-gray-900 p-4 rounded mt-4">
                  <h4 className="font-semibold mb-2">PostHog Analytics</h4>
                  <p className="text-sm mb-2">
                    Vi bruker <strong>PostHog</strong> som vår primære analyseløsning. PostHog er et personvernvennlig
                    alternativ som tilbyr:
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-sm">
                    <li><strong>Cookiefri analyse:</strong> PostHog kan konfigureres til å fungere uten å sette cookies</li>
                    <li><strong>IP-anonymisering:</strong> IP-adresser anonymiseres før lagring</li>
                    <li><strong>Self-hosted mulighet:</strong> Data kan lagres i EU/EØS</li>
                    <li><strong>GDPR-compliant:</strong> Fullt kompatibel med europeisk personvernlovgivning</li>
                  </ul>
                  <p className="text-sm mt-3">
                    <strong>Data som samles:</strong> Sidevisninger, klikk, tidspunkt, henvisende side, nettlesertype,
                    operativsystem, skjermoppløsning (anonymisert)
                    <br />
                    <strong>Varighet:</strong> Maksimalt 26 måneder
                    <br />
                    <strong>Mer informasjon:</strong>{' '}
                    <a href="https://posthog.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      PostHog Privacy Policy
                    </a>
                  </p>
                </div>

                <p className="mt-3 text-sm">
                  <strong>Kan deaktiveres:</strong> Ja (vi vil ikke kunne forbedre tjenesten basert på bruksmønstre)
                </p>
              </div>

              <div className="border-l-4 border-orange-600 pl-6 py-4 bg-orange-50 dark:bg-orange-950">
                <h3 className="text-xl font-semibold mb-3">4.4 Markedsføringscookies (ikke i bruk)</h3>
                <p className="mb-3">
                  <strong>Formål:</strong> Spore besøkende over nettsider for å vise relevante annonser og måle
                  kampanjeeffektivitet.
                </p>
                <div className="bg-green-100 dark:bg-green-900 border border-green-600 p-4 rounded mt-3">
                  <p className="font-semibold mb-2">Viktig informasjon</p>
                  <p>
                    Lomis bruker per nå <strong>IKKE markedsføringscookies eller tredjepartsannonsering</strong>. Vi
                    viser ikke personaliserte annonser, og deler ikke data med annonsenettverk eller sosiale medier
                    for markedsføringsformål.
                  </p>
                </div>
                <p className="mt-4 text-sm">
                  <strong>Fremtidig bruk:</strong> Hvis vi i fremtiden velger å bruke markedsføringscookies, vil vi:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-sm mt-2">
                  <li>Innhente ditt eksplisitte samtykke via cookie-banner før aktivering</li>
                  <li>Gi deg muligheten til å godta eller avslå markedsføringscookies separat</li>
                  <li>Oppdatere denne cookiepolicyen med detaljert informasjon om hvilke tjenester som brukes</li>
                  <li>Gi deg enkle verktøy for å trekke tilbake samtykket når som helst</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Tredjepartscookies og eksterne tjenester</h2>
            <p>
              Vår nettside kan inneholde innhold eller funksjoner fra tredjeparter, som kan sette egne cookies på din
              enhet. Vi har begrenset kontroll over disse cookies, og du bør konsultere disse selskapenes egne
              personvernerklæringer for mer informasjon.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">5.1 Aktive tredjepartstjenester</h3>
            <div className="space-y-4 mt-4">
              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">PostHog Analytics</h4>
                <p className="text-sm mt-1">
                  <strong>Formål:</strong> Analyse og produktforbedring
                  <br />
                  <strong>Personvernpolicy:</strong>{' '}
                  <a href="https://posthog.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    posthog.com/privacy
                  </a>
                  <br />
                  <strong>Type:</strong> Analyse (cookiefri tilgjengelig)
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">Vercel (Hosting)</h4>
                <p className="text-sm mt-1">
                  <strong>Formål:</strong> Hosting, CDN og lastbalansering
                  <br />
                  <strong>Personvernpolicy:</strong>{' '}
                  <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    vercel.com/legal/privacy-policy
                  </a>
                  <br />
                  <strong>Type:</strong> Nødvendig for drift
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">Stripe (Betalinger)</h4>
                <p className="text-sm mt-1">
                  <strong>Formål:</strong> Betalingsprosessering (kun når relevant)
                  <br />
                  <strong>Personvernpolicy:</strong>{' '}
                  <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    stripe.com/privacy
                  </a>
                  <br />
                  <strong>Type:</strong> Nødvendig for transaksjoner
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mt-6 mb-3">5.2 Potensielle fremtidige tjenester</h3>
            <p>
              Vi kan i fremtiden integrere tilleggstjenester som Google Analytics, Facebook Pixel, LinkedIn Insight Tag
              eller andre analyseverktøy. Hvis vi gjør det, vil vi oppdatere denne cookiepolicyen og innhente nødvendig
              samtykke før aktivering.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Hvordan administrere og kontrollere cookies</h2>
            <p>
              Du har full kontroll over cookies og kan når som helst endre dine preferanser. Her er måter å administrere
              cookies på:
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">6.1 Gjennom vårt cookie-samtykkevindu</h3>
            <p>
              Når du besøker vår nettside for første gang, vil du se et cookie-samtykkevindu hvor du kan:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Akseptere alle cookies</li>
              <li>Avvise ikke-nødvendige cookies</li>
              <li>Tilpasse preferanser per kategori (nødvendige, funksjonelle, analyse, markedsføring)</li>
            </ul>
            <p className="mt-3">
              Du kan når som helst endre dine valg ved å klikke på &ldquo;Cookie-innstillinger&rdquo; i bunnteksten på nettsiden.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">6.2 Gjennom nettleserinnstillinger</h3>
            <p>Alle moderne nettlesere lar deg kontrollere cookies gjennom innstillingene:</p>
            <div className="space-y-3 mt-4">
              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">Google Chrome</h4>
                <p className="text-sm">
                  Innstillinger → Personvern og sikkerhet → Cookies og andre nettstedsdata
                  <br />
                  <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Detaljert veiledning
                  </a>
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">Mozilla Firefox</h4>
                <p className="text-sm">
                  Innstillinger → Personvern og sikkerhet → Cookies og nettstedsdata
                  <br />
                  <a href="https://support.mozilla.org/nb/kb/utvidet-sporingsvern" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Detaljert veiledning
                  </a>
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">Safari</h4>
                <p className="text-sm">
                  Innstillinger → Personvern → Blokker cookies
                  <br />
                  <a href="https://support.apple.com/nb-no/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Detaljert veiledning
                  </a>
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">Microsoft Edge</h4>
                <p className="text-sm">
                  Innstillinger → Cookies og nettstedstillatelser → Administrer og slett cookies
                  <br />
                  <a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Detaljert veiledning
                  </a>
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mt-6 mb-3">6.3 Opt-out fra tredjepartsanalyse</h3>
            <p>Du kan også velge bort spesifikke analysetjenester:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>
                <strong>PostHog:</strong> Aktivér &ldquo;Do Not Track&rdquo; i nettleseren din, eller kontakt oss for å bli ekskludert
              </li>
              <li>
                <strong>Google Analytics:</strong>{' '}
                <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  Google Analytics Opt-out Browser Add-on
                </a> (hvis vi legger det til i fremtiden)
              </li>
            </ul>

            <div className="bg-yellow-50 dark:bg-yellow-950 border-l-4 border-yellow-600 p-6 rounded mt-6">
              <h4 className="font-semibold mb-2">Viktig informasjon om å blokkere cookies</h4>
              <p>
                Hvis du blokkerer eller sletter cookies, kan enkelte funksjoner på nettsiden slutte å fungere korrekt.
                For eksempel kan innlogging, preferanser og skjemainnsending bli påvirket. Nødvendige cookies kan ikke
                deaktiveres uten at det bryter grunnleggende funksjonalitet.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Do Not Track (DNT) og Global Privacy Control (GPC)</h2>
            <p>
              Vi respekterer &ldquo;Do Not Track&rdquo; (DNT) og &ldquo;Global Privacy Control&rdquo; (GPC) signaler sendt av nettleseren din.
              Hvis du har aktivert DNT eller GPC, vil vi:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Ikke sette analysecookies eller sporingscookies</li>
              <li>Minimere datainnsamling til kun det som er strengt nødvendig for drift</li>
              <li>Anonymisere IP-adresser og annen identifiserbar informasjon</li>
              <li>Ikke dele data med tredjepartsanalysetjenester (utenom infrastruktur nødvendig for hosting)</li>
            </ul>
            <p className="mt-4">
              For å aktivere DNT eller GPC, sjekk innstillingene i nettleseren din under personvern/sikkerhet.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Oppbevaring og sletting av cookies</h2>
            <p>
              Forskjellige cookies har ulik varighet:
            </p>
            <div className="space-y-3 mt-4">
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Session cookies:</span>
                <span>Slettes automatisk når du lukker nettleseren</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Nødvendige cookies:</span>
                <span>Opptil 1 år</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Funksjonelle cookies:</span>
                <span>Opptil 2 år</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Analysecookies:</span>
                <span>Opptil 26 måneder</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Markedsføringscookies:</span>
                <span>Ikke i bruk (ville vært opptil 12 måneder hvis aktivert)</span>
              </div>
            </div>
            <p className="mt-4">
              Du kan når som helst slette alle cookies manuelt gjennom nettleserinnstillingene dine. Merk at dette vil
              tilbakestille alle preferanser og kan kreve at du logger inn på nytt.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">9. Endringer i cookiepolicyen</h2>
            <p>
              Vi kan oppdatere denne cookiepolicyen fra tid til annen for å reflektere endringer i våre praksiser,
              teknologier eller juridiske krav. Når vi gjør vesentlige endringer, vil vi varsle deg via:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Oppdatert &ldquo;Sist oppdatert&rdquo;-dato øverst på denne siden</li>
              <li>Tydelig melding på nettsiden i minimum 30 dager</li>
              <li>E-post til registrerte brukere (hvis relevant)</li>
              <li>Nytt cookie-samtykkevindu hvis det introduseres nye kategorier</li>
            </ul>
            <p className="mt-4">
              Vi oppfordrer deg til å gjennomgå denne cookiepolicyen regelmessig for å holde deg informert om hvordan
              vi bruker cookies og beskytter ditt personvern.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Kontaktinformasjon og spørsmål</h2>
            <p>
              Hvis du har spørsmål om vår bruk av cookies, ønsker å utøve dine rettigheter, eller trenger hjelp med å
              administrere cookie-innstillinger, vennligst kontakt oss:
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg mt-4">
              <h3 className="text-lg font-semibold mb-3">Lomis (Ruud Digital Solutions)</h3>
              <ul className="list-none space-y-2">
                <li><strong>E-post:</strong> <a href="mailto:hello@lomis.no" className="text-primary hover:underline">hello@lomis.no</a></li>
                <li><strong>Selskap:</strong> Ruud Digital Solutions</li>
                <li><strong>Adresse:</strong> Straume, Norge</li>
                <li><strong>Org.nr:</strong> 932 375 311</li>
              </ul>
            </div>

            <p className="mt-6">
              For mer informasjon om hvordan vi behandler dine personopplysninger generelt, se vår{' '}
              <a href="/privacy" className="text-primary hover:underline">personvernerklæring</a>.
            </p>
          </section>

          <section className="bg-blue-50 dark:bg-blue-950 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Dine rettigheter i sammendrag</h2>
            <p className="mb-4">
              I henhold til GDPR og norsk personopplysningslov har du følgende rettigheter relatert til cookies og
              personopplysninger:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Rett til informasjon:</strong> Få vite hvilke cookies vi bruker og hvorfor</li>
              <li><strong>Rett til samtykke:</strong> Gi eller nekte samtykke til ikke-nødvendige cookies</li>
              <li><strong>Rett til å trekke tilbake samtykke:</strong> Når som helst endre dine cookie-preferanser</li>
              <li><strong>Rett til innsyn:</strong> Be om informasjon om data samlet via cookies</li>
              <li><strong>Rett til sletting:</strong> Be om at data samlet via cookies slettes</li>
              <li><strong>Rett til å klage:</strong> Kontakte Datatilsynet hvis du mener vi bryter reglene</li>
            </ul>
            <p className="mt-4">
              For å utøve disse rettighetene, kontakt oss på{' '}
              <a href="mailto:hello@lomis.no" className="text-primary hover:underline">hello@lomis.no</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
