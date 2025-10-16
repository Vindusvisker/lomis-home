import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Vilkår for bruk | Lomis',
  description: 'Vilkår og betingelser for bruk av Lomis sine tjenester - fullstendige avtalevilkår for webutvikling og digitale tjenester',
}

export default function TermsPage() {
  return (
    <div className="container py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Vilkår for bruk</h1>
        <p className="text-muted-foreground mb-8">Sist oppdatert: {new Date().toLocaleDateString('nb-NO')}</p>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Avtalens omfang og aksept</h2>
            <p>
              Disse leveransevilkårene (&ldquo;Vilkårene&rdquo;) regulerer alle avtaler mellom <strong>Ruud Digital Solutions</strong>
              (org.nr. 932 375 311), heretter kalt &ldquo;Lomis&rdquo;, &ldquo;vi&rdquo;, &ldquo;oss&rdquo; eller &ldquo;vår&rdquo;, og kunden (&ldquo;Kunden&rdquo;, &ldquo;du&rdquo; eller &ldquo;din&rdquo;)
              for levering av digitale tjenester, inkludert men ikke begrenset til webutvikling, webdesign, hosting,
              vedlikehold, konsulentbistand og relaterte tjenester.
            </p>
            <p className="mt-4">
              Disse Vilkårene gjelder primært for <strong>B2B-transaksjoner</strong> (bedrift-til-bedrift). For
              forbrukere gjelder forbrukerkjøpsloven og angrerettloven som ufravikelig rett, og vi har inkludert
              spesifikke forbrukerbestemmelser der det er relevant (se punkt 13.1).
            </p>
            <p className="mt-4">
              Ved å inngå avtale med Lomis, bestille Tjenester, akseptere tilbud eller bruke våre tjenester, aksepterer
              du å være juridisk bundet av disse Vilkårene. Hvis du handler på vegne av en juridisk enhet (f.eks. et
              selskap), garanterer du at du har fullmakt til å binde enheten til disse Vilkårene.
            </p>
            <p className="mt-4">
              <strong>Hvis du ikke aksepterer disse Vilkårene i sin helhet, har du ikke rett til å bruke våre Tjenester.</strong>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Definisjoner</h2>
            <p>I disse Vilkårene skal følgende begreper ha den betydning som fremgår nedenfor:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Tjenester:</strong> Alle digitale tjenester levert av Lomis, inkludert webutvikling, design, hosting, vedlikehold, support og konsulentbistand</li>
              <li><strong>Leveranse:</strong> Endelig produkt eller tjeneste levert til Kunden i henhold til avtalt spesifikasjon</li>
              <li><strong>Prosjekt:</strong> Et avgrenset oppdrag med definert omfang, tidslinje og pris</li>
              <li><strong>Serviceavtale:</strong> Løpende avtale om vedlikehold, hosting, support eller andre kontinuerlige tjenester</li>
              <li><strong>Plattform:</strong> Den tekniske infrastrukturen Lomis leverer, inkludert servere, databaser og applikasjoner</li>
              <li><strong>Innhold:</strong> All data, tekst, bilder, videoer, filer og annen informasjon som lastes opp eller publiseres av Kunden</li>
              <li><strong>Bakgrunnsmateriale:</strong> Lomis&rsquo; eksisterende kode, verktøy, rammeverk og metodikk utviklet før eller uavhengig av Kundens Prosjekt</li>
              <li><strong>Prosjektmateriale:</strong> Kode, design og innhold utviklet spesifikt for Kunden som del av Leveransen</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Tjenestebeskrivelse og leveringsomfang</h2>
            <p>
              Lomis tilbyr følgende hovedtjenester:
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">3.1 Webutvikling og design</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Utvikling av nettsider, webapplikasjoner og digitale løsninger</li>
              <li>Design og brukeropplevelse (UX/UI)</li>
              <li>Frontend- og backend-utvikling</li>
              <li>Integrasjoner med tredjepartstjenester</li>
              <li>Responsivt design for alle enheter</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">3.2 Hosting og infrastruktur</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Cloud-basert hosting via anerkjente leverandører (Vercel, Neon, m.fl.)</li>
              <li>Databaseadministrasjon</li>
              <li>SSL-sertifikater og sikkerhetstiltak</li>
              <li>Content Delivery Network (CDN) for rask lasting</li>
              <li>Mål for oppetid 99,9% per kalendermåned (basert på infrastrukturleverandørers målinger)</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">3.3 Vedlikehold og support</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Teknisk vedlikehold og oppdateringer</li>
              <li>Sikkerhetsoppdateringer og feilretting</li>
              <li>Kundesupport via e-post og chat</li>
              <li>Overvåkning av oppetid og ytelse</li>
              <li>Daglige backups med rullerende oppbevaring</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">3.4 Tilleggsmoduler og utvidelser</h3>
            <p>
              Tilleggsmoduler som nettbutikk, bookingsystem, medlemssystem, betalingsintegrasjoner eller andre
              spesialfunksjoner er ikke inkludert i standardpakker med mindre annet er eksplisitt avtalt skriftlig.
              Slike funksjoner prises og leveres i henhold til egne tilbud og avtaler.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">3.5 Underleverandører</h3>
            <p>
              Lomis kan benytte underleverandører (inkludert frilansere og tredjepartsleverandører) for å levere
              Tjenestene. Lomis er fullt ansvarlig for underleverandørers ytelser og overholdelse av disse Vilkårene.
              Underleverandører vil være bundet av konfidensialitet og personvern tilsvarende disse Vilkårene.
            </p>

            <div className="bg-blue-50 dark:bg-blue-950 border-l-4 border-blue-600 p-6 rounded mt-6">
              <h4 className="font-semibold mb-2">Viktig informasjon om tjenesteleveranse</h4>
              <p>
                Lomis forbeholder seg retten til å endre, suspendere eller avslutte Tjenester med rimelig varsel
                (minimum 30 dager for Serviceavtaler, umiddelbart ved alvorlige brudd på Vilkårene). Vi forplikter oss til å
                levere Tjenester med profesjonell kompetanse og i samsvar med bransjestandarder, men kan ikke garantere
                spesifikke forretningsmessige resultater eller suksess.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Aksept av leveranse og endringsprosess</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">4.1 Aksept av leveranse</h3>
            <p>
              Kunden skal innen <strong>5 (fem) virkedager</strong> etter at Leveransen er gjort tilgjengelig i testmiljø
              skriftlig melde eventuelle avvik mot avtalt spesifikasjon. Meldes ingen avvik innen fristen, anses
              Leveransen som akseptert.
            </p>
            <p className="mt-3">
              Avvik som skyldes endrede behov, nye ønsker, begrensninger i tredjepartstjenester eller forhold utenfor
              avtalt spesifikasjon anses ikke som feil, men som endringsønsker som håndteres i henhold til punkt 4.2.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">4.2 Endringer og endringsordre (Change Requests)</h3>
            <p>
              Alle endringer, tillegg eller justeringer utover avtalt omfang og spesifikasjon håndteres som
              endringsordre med eget estimat, pris og justert tidslinje. Endringsordre skal godkjennes skriftlig
              av begge parter før arbeidet påbegynnes.
            </p>
            <p className="mt-3">
              Lomis påbegynner ikke endringsarbeid før Kunden har gitt skriftlig aksept av estimat og pris. Hvis
              Kunden ber om endringer som vil påvirke avtalt leveringsdato, justeres tidslinjen tilsvarende.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">4.3 Kundens samarbeidsplikt</h3>
            <p>
              Kunden skal samarbeide aktivt og gi nødvendig tilbakemelding innen <strong>5 virkedager</strong> etter
              henvendelse fra Lomis. Manglende respons kan medføre forsinkelser i Prosjektet, og slike forsinkelser
              skal ikke tilregnes Lomis.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Kundens forpliktelser og ansvar</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">5.1 Informasjon og samarbeid</h3>
            <p>Kunden forplikter seg til å:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Oppgi korrekt, fullstendig og oppdatert informasjon til enhver tid</li>
              <li>Levere alt nødvendig materiale, innhold, tilganger og informasjon som kreves for gjennomføring</li>
              <li>Varsle Lomis umiddelbart ved endringer i kontaktinformasjon</li>
              <li>Respondere på henvendelser innen rimelig tid (normalt innen 5 virkedager)</li>
              <li>Navngi en kontaktperson med beslutningsmyndighet for Prosjektet</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">5.2 Sikkerhet og tilgangskontroll</h3>
            <p>Kunden er ansvarlig for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Å holde alle påloggingsdetaljer, passord og API-nøkler konfidensielle</li>
              <li>Å varsle Lomis umiddelbart ved mistanke om uautorisert tilgang</li>
              <li>Å sikre at kun autoriserte personer har tilgang til administrasjonspanelet</li>
              <li>Å bruke sterke passord og aktivere tofaktorautentisering når tilgjengelig</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">5.3 Ansvar for innhold og lovlighet</h3>
            <div className="bg-yellow-50 dark:bg-yellow-950 border-l-4 border-yellow-600 p-6 rounded mt-4">
              <h4 className="font-semibold mb-3">Kritisk ansvarsdeling</h4>
              <p className="mb-4">
                <strong>Kunden er alene ansvarlig for alt Innhold som publiseres, lastes opp eller distribueres via Plattformen.</strong>
                Dette inkluderer, men er ikke begrenset til:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>All tekst, bilder, videoer, lydopptak, nedlastbare filer og annet materiale</li>
                <li>Personopplysninger som samles inn via kontaktskjemaer, nyhetsbrevpåmelding, kommentarfelt eller andre funksjoner</li>
                <li>At innsamling og behandling av personopplysninger skjer i samsvar med GDPR, personopplysningsloven og annen gjeldende lovgivning</li>
                <li>At Innhold ikke bryter opphavsrett, varemerkerettigheter, patentrettigheter eller andre immaterielle rettigheter</li>
                <li>At tredjepartselementer (fonter, bilder, ikoner, plugins) er lovlig lisensiert og at Kunden har nødvendig rett til bruk</li>
                <li>At Innhold ikke er ulovlig, krenkende, ærekrenkende, hatefullt, trakasserende, truende, pornografisk eller på annen måte i strid med norsk lov</li>
                <li>At Innhold ikke inneholder virus, malware, trojanere eller annen skadelig programvare</li>
              </ul>
              <p className="mt-4 font-semibold">
                Lomis har ingen plikt til å overvåke, gjennomgå eller moderere Kundens Innhold, og påtar seg intet ansvar
                for innhold publisert av Kunden.
              </p>
            </div>

            <h3 className="text-xl font-semibold mt-6 mb-3">5.4 GDPR og personvernansvar</h3>
            <p>
              Når Kunden samler inn personopplysninger via Plattformen (f.eks. gjennom kontaktskjemaer, nyhetsbrev, analytics,
              chatfunksjoner eller andre integrasjoner), er <strong>Kunden behandlingsansvarlig</strong> for disse
              personopplysningene i henhold til GDPR.
            </p>
            <p className="mt-4">
              Dette innebærer at Kunden må:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Ha gyldig rettslig grunnlag for innsamling og behandling (f.eks. samtykke, avtaleinngåelse, legitim interesse)</li>
              <li>Informere brukere om hvilke personopplysninger som samles inn, hvorfor og hvordan (via egen personvernerklæring)</li>
              <li>Implementere cookie-banner eller samtykkeløsning hvis det brukes markedsføringscookies eller sporingstjenester</li>
              <li>Respektere de registrertes rettigheter (innsyn, sletting, retting, dataportabilitet, m.m.)</li>
              <li>Inngå databehandleravtale med Lomis hvis Lomis har tilgang til eller behandler personopplysninger på vegne av Kunden (se punkt 9.1)</li>
              <li>Melde databrudd til Datatilsynet og berørte personer i henhold til GDPR artikkel 33 og 34</li>
            </ul>
            <p className="mt-4">
              Lomis fungerer som <strong>databehandler</strong> for teknisk lagring og prosessering, men Kunden beholder
              det fulle ansvaret for lovligheten av personvernbehandlingen. Kunden forplikter seg til å holde Lomis skadesløs
              for alle krav, tap eller sanksjoner som følge av Kundens brudd på personvernlovgivningen.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">5.5 Forbudt bruk</h3>
            <p>Kunden forplikter seg til å <strong>ikke</strong>:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Bruke Tjenestene til ulovlige formål eller aktiviteter som bryter norsk eller internasjonal lov</li>
              <li>Distribuere spam, phishing, malware eller annen skadelig programvare</li>
              <li>Forsøke å få uautorisert tilgang til andre systemer eller data</li>
              <li>Utføre DDoS-angrep, hacking eller andre ondsinnede aktiviteter</li>
              <li>Misbruke eller overbelaste Plattformen på måter som påvirker andre brukere eller systemets stabilitet</li>
              <li>Reverse-engineere, dekompilere eller på annen måte forsøke å få tilgang til kildekoden til proprietær programvare</li>
              <li>Viderelisensiere, selge eller leie ut Tjenestene til tredjeparter uten skriftlig samtykke</li>
              <li>Bruke Tjenestene på måter som kan skade Lomis&rsquo; omdømme eller merkevare</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Priser, betaling og fakturering</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">6.1 Priser og valuta</h3>
            <p>
              Alle priser er oppgitt i <strong>norske kroner (NOK) eksklusiv merverdiavgift (mva)</strong>, med mindre annet
              er eksplisitt angitt. For bedriftskunder innenfor Norge tillegges 25% mva i henhold til gjeldende lovgivning.
              Kunder utenfor Norge faktureres uten mva i samsvar med omvendt avgiftsplikt-reglene.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">6.2 Betalingsbetingelser</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Prosjekter:</strong> Normalt 40% forskudd ved oppstart, 40% ved levering til testmiljø, 20% ved endelig aksept. Andre betalingsplaner kan avtales skriftlig.</li>
              <li><strong>Serviceavtaler:</strong> Faktureres månedlig eller årlig forskuddsvis, avhengig av avtalt betalingsperiode.</li>
              <li><strong>Timefakturering:</strong> Faktureres månedlig etterskuddsvis basert på faktisk tidsforbruk.</li>
              <li><strong>Betalingsfrist:</strong> 14 dager fra fakturadato, med mindre annet er avtalt.</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">6.3 Mislighold ved betaling</h3>
            <p>
              Ved forsinket betaling påløper forsinkelsesrenter i henhold til norsk forsinkelsesrentelov.
              Ved manglende betaling over 10 (ti) virkedager etter forfall kan Lomis:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Midlertidig stanse arbeid og/eller tilgang til Tjenestene inntil utestående beløp er betalt</li>
              <li>Kreve et rimelig gjenopptakelsesgebyr for koordinering og konteksthenting ved gjenopptakelse av arbeid</li>
              <li>Sende saken til inkasso, hvor Kunden vil bli belastet for alle inkassokostnader</li>
              <li>Avslutte avtalen med umiddelbar virkning (se punkt 10.3)</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">6.4 Prisendringer</h3>
            <p>
              Lomis forbeholder seg retten til å justere priser på løpende Serviceavtaler med <strong>minimum 30 dagers skriftlig varsel</strong>.
              Prisendringer gjelder ikke for allerede inngåtte Prosjekter med fast pris, men kan gjelde for fremtidige
              fornyelser av Serviceavtaler. Prisøkninger vil normalt ikke overstige konsumprisindeks (KPI) + 5% per år,
              med mindre det er vesentlige endringer i kostnadsnivå for tredjeparts tjenester.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">6.5 Transparent prising - ingen skjulte kostnader</h3>
            <div className="bg-green-50 dark:bg-green-950 p-6 rounded">
              <h4 className="font-semibold mb-2">Transparent prising</h4>
              <p>
                Lomis opererer med transparent prising uten skjulte oppstartskostnader eller bindingstid på standardpakker.
                Alle priser, betingelser og eventuelle tilleggskostnader (som domeneregistrering, premium plugins eller
                ekstra serverplass) spesifiseres tydelig i tilbud og avtale før oppstart.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Immaterielle rettigheter og eierskap</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">7.1 Lomis&rsquo; eierskap</h3>
            <p>
              Alt Bakgrunnsmateriale (eksisterende kode, design, verktøy, rammeverk, biblioteker, templates og annen åndsverk)
              som Lomis har utviklet før eller uavhengig av Kundens Prosjekt, forblir Lomis&rsquo; eksklusive eiendom. Dette inkluderer:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Gjenbrukbare kodebiblioteker og komponenter</li>
              <li>Design-systemer og UI-komponenter</li>
              <li>Proprietære utviklingsverktøy og prosesser</li>
              <li>Lomis&rsquo; logo, merkevare og visuell identitet</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">7.2 Kundens eierskap og lisens</h3>
            <p>
              Ved <strong>fullstendig betaling</strong> av alle faktura overføres eierskap til Prosjektmateriale
              (kode, design og innhold utviklet spesifikt for Kunden) til Kunden, med følgende begrensninger:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Bakgrunnsmateriale og gjenbrukbare komponenter forblir Lomis&rsquo; eiendom</li>
              <li>Kunden mottar en ikke-eksklusiv, tidsubegrenset, verdensomspennende og ugjenkallelig lisens til å bruke Bakgrunnsmateriale som del av Leveransen, begrenset til bruk i Leveransen</li>
              <li>Tredjeparts biblioteker, rammeverk og åpen kildekode-programvare er lisensiert i henhold til sine respektive lisenser</li>
              <li>Lomis beholder retten til å bruke generell kunnskap, erfaring og teknikker tilegnet under Prosjektet</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">7.3 Åpen kildekode (OSS)</h3>
            <p>
              Komponenter lisensiert under åpen kildekode-lisenser leveres under respektive OSS-lisenser.
              Ingenting i disse Vilkårene skal begrense rettigheter gitt av slike lisenser. Kunden er ansvarlig for
              å overholde vilkårene i alle OSS-lisenser for komponenter brukt i Leveransen.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">7.4 Kundens innhold og tredjepartselementer</h3>
            <p>
              Kunden beholder full eierskap og alle rettigheter til sitt eget Innhold (tekst, bilder, videoer, logoer, etc.).
              Ved å laste opp Innhold til Plattformen gir Kunden Lomis en begrenset, ikke-eksklusiv, verdensomspennende
              lisens til å lagre, behandle, kopiere og vise Innholdet i den grad det er nødvendig for å levere Tjenestene.
            </p>
            <p className="mt-3">
              Kunden er ansvarlig for at alle tredjepartselementer (f.eks. fonter, bilder, ikoner, stockfoto, premium plugins)
              er lovlig lisensiert og at Kunden har nødvendig rett til å bruke disse i Leveransen.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">7.5 Tredjepartsrettigheter (IP-indemnity)</h3>
            <div className="bg-blue-50 dark:bg-blue-950 border-l-4 border-blue-600 p-6 rounded">
              <h4 className="font-semibold mb-3">Lomis&rsquo; ansvar for tredjepartskrav</h4>
              <p className="mb-3">
                Lomis skal forsvare og holde Kunden skadesløs mot krav fra tredjepart om at Prosjektmateriale levert av
                Lomis gjør inngrep i tredjeparts immaterielle rettigheter, forutsatt at:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Kunden uten ugrunnet opphold varsler Lomis skriftlig om kravet</li>
                <li>Lomis gis full kontroll over forsvar og eventuelle forliksforhandlinger</li>
                <li>Kunden yter rimelig bistand etter forespørsel fra Lomis</li>
              </ul>
              <p className="mt-3">
                Lomis kan etter eget valg (i) skaffe nødvendig lisens, (ii) endre Leveransen for å unngå inngrep, eller
                (iii) refundere forholdsmessig vederlag og avslutte avtalen. Lomis&rsquo; ansvar for IP-indemnity er begrenset
                til 2× den generelle ansvarscap angitt i punkt 8.1.
              </p>
              <p className="mt-3 text-sm">
                <strong>Unntak:</strong> Lomis har ikke ansvar for krav som skyldes (a) Kundens Innhold eller tredjepartselementer
                levert av Kunden, (b) endringer gjort av Kunden eller tredjeparter etter Leveranse, (c) bruk i strid med avtalt
                formål, eller (d) kombinasjon med produkter eller tjenester Lomis ikke har levert.
              </p>
            </div>

            <h3 className="text-xl font-semibold mt-6 mb-3">7.6 Porteføljebruk og markedsføring</h3>
            <p>
              Lomis forbeholder seg retten til å bruke skjermbilder og beskrivelser av gjennomførte Prosjekter for
              markedsføringsformål (portefølje, case studies, sosiale medier, presentasjoner), med mindre Kunden
              eksplisitt har bedt om konfidensialitet skriftlig. Lomis vil ikke offentliggjøre fortrolig forretningsinformasjon
              eller sensitiv data.
            </p>
            <p className="mt-3">
              Kunden kan reservere seg mot porteføljebruk ved skriftlig varsel til Lomis, og Lomis vil da fjerne eller
              anonymisere materialet innen rimelig tid (normalt innen 30 dager).
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">7.7 IP-status ved avbrudd av Prosjekt</h3>
            <p>
              Ved oppsigelse eller avbrudd av Prosjekt før fullføring (se punkt 10.2) skal Lomis levere arbeidsresultat
              frem til avbruddsdato etter at Kunden har betalt for utført arbeid. Kundens lisens til Bakgrunnsmateriale
              vil gjelde for det leveransegrunnlag som er betalt, men Lomis forbeholder seg retten til å ikke levere
              ufullstendig eller ikke-funksjonelt arbeid.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Garantier og servicenivåavtale (SLA)</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">8.1 Garantier for utviklingsprosjekter</h3>
            <p>
              Lomis garanterer at:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Arbeidet utføres med profesjonell kompetanse og i samsvar med bransjestandarder</li>
              <li>Leveransen vil være i hovedsak i samsvar med avtalt spesifikasjon ved aksept</li>
              <li>Kritiske feil som hindrer grunnleggende funksjonalitet vil bli rettet uten ekstra kostnad i inntil 90 dager etter Leveranse</li>
            </ul>
            <p className="mt-4">
              Lomis garanterer <strong>ikke</strong>:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>At Plattformen vil være helt feilfri eller uten avbrudd</li>
              <li>Kompatibilitet med alle nettlesere og enheter (vi støtter moderne, oppdaterte nettlesere)</li>
              <li>Spesifikke forretningsresultater som trafikk, konverteringer eller inntekter</li>
              <li>At Plattformen vil være immun mot hacking eller sikkerhetsbrudd (men vi implementerer bransjestandarder for sikkerhet)</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">8.2 Tjenestekvalitet og oppetid (SLA)</h3>
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded">
              <h4 className="font-semibold mb-3">Mål for oppetid</h4>
              <p className="mb-3">
                Lomis tilstreber høy oppetid for hostede tjenester med et mål om <strong>99,9% oppetid per kalendermåned</strong>,
                målt hos infrastrukturleverandørene (Vercel, Neon, m.fl.). Dette tilsvarer maksimalt ~43 minutter nedetid per måned.
              </p>
              <p className="mb-3">
                <strong>Planlagt vedlikehold:</strong> Vi forbeholder oss retten til å utføre planlagt vedlikehold med minimum
                24 timers varsel. Slikt vedlikehold legges normalt i tidsrommet 00:00–06:00 CET for å minimere påvirkning,
                og teller ikke mot oppetidsmålet.
              </p>

              <h4 className="font-semibold mt-4 mb-2">Responsmål for support</h4>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li><strong>P1 (kritisk nedetid):</strong> Første respons innen 4 timer, arbeid kontinuerlig til midlertidig løsning er på plass</li>
                <li><strong>P2 (vesentlig funksjonstap):</strong> Første respons innen 1 arbeidsdag</li>
                <li><strong>P3 (mindre feil/forbedring):</strong> Første respons innen 3 arbeidsdager</li>
              </ul>

              <p className="mt-4">
                <strong>Viktig:</strong> Vi garanterer ikke 100% oppetid, og kan ikke holdes ansvarlige for nedetid forårsaket av:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2 text-sm">
                <li>Tredjeparts infrastruktur (Vercel, Neon, CDN-leverandører, DNS-tjenester)</li>
                <li>DDoS-angrep eller andre ondsinnede aktiviteter</li>
                <li>Internettleverandørers problemer eller nettverksfeil</li>
                <li>Force majeure-hendelser (se punkt 11)</li>
                <li>Kundens egne handlinger eller Innhold som forårsaker nedetid</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold mt-6 mb-3">8.3 Ansvarsbegrensning for tredjeparts nedetid</h3>
            <p>
              Lomis benytter anerkjente tredjepartsleverandører (Vercel for hosting, Neon for database, Stripe for betaling,
              PostHog for analyse, m.fl.) for å levere infrastruktur og tilleggsfunksjonalitet. Vi er <strong>ikke juridisk
              eller økonomisk ansvarlige</strong> for:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Driftsstans, treghet eller ytelsesproblemer forårsaket av tredjepartsleverandører</li>
              <li>Datatap eller sikkerhetshendelser hos tredjepartsleverandører</li>
              <li>Endringer i priser, vilkår eller funksjonalitet hos tredjepartsleverandører</li>
              <li>Oppsigelse eller nedleggelse av tredjepartstjenester</li>
            </ul>
            <p className="mt-4">
              Vi forplikter oss til å velge pålitelige leverandører med solid rykte, robust sikkerhet og høy oppetid, samt
              å assistere med migrering til alternative løsninger hvis en leverandør skulle bli utilgjengelig.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">9. Datasikkerhet, backup og databehandleravtale</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">9.1 Databehandleravtale (DPA)</h3>
            <p>
              Når Lomis behandler personopplysninger på vegne av Kunden som del av Tjenestene, fungerer Lomis som
              <strong> databehandler</strong> og Kunden som <strong>behandlingsansvarlig</strong>. En separat
              databehandleravtale (DPA) i samsvar med GDPR artikkel 28 gjøres tilgjengelig ved forespørsel og inngås
              elektronisk eller skriftlig.
            </p>
            <p className="mt-3">
              DPA vil spesifisere behandlingsformål, datatyper, varighet, sikkerhetstiltak og partenes forpliktelser
              i henhold til GDPR. For mer informasjon om vår personvernpraksis, se vår{' '}
              <a href="/privacy" className="text-primary hover:underline">personvernerklæring</a>.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">9.2 Datasikkerhet og dataområde</h3>
            <p>
              Personopplysninger og kundedata lagres primært i <strong>EU/EØS-området</strong> når tilgjengelig gjennom
              våre leverandører (Neon Database i EU, Vercel med servere i EU). Ved nødvendig bruk av leverandører utenfor
              EU/EØS vil overføring skje med gyldig overføringsgrunnlag, typisk EUs standardkontraktklausuler (SCCs) eller
              tilsvarende mekanismer i samsvar med GDPR kapittel V.
            </p>
            <p className="mt-3">
              Lomis implementerer passende tekniske og organisatoriske tiltak for å beskytte personopplysninger og
              konfidensiell informasjon (se vår personvernerklæring for detaljert oversikt). Alle ansatte og underleverandører
              er bundet av taushetsplikt.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">9.3 Backup og gjenoppretting</h3>
            <p>
              Backuper tas <strong>daglig</strong> med rullerende oppbevaring i minimum 7 (syv) dager. Lomis tilstreber
              kort gjenopprettingstid ved datatap, men gir ingen garanti for spesifikke RPO (Recovery Point Objective)
              eller RTO (Recovery Time Objective) utover det infrastrukturleverandører tilbyr.
            </p>
            <p className="mt-3">
              <strong>Viktig:</strong> Backuper er ikke å anse som langtidsarkiv. Kunden bør ta egne sikkerhetskopier
              av kritiske data ved behov.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">9.4 Dataportabilitet og sletting</h3>
            <p>
              Ved avtale oppsigelse eller på forespørsel vil Lomis:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Tilby eksport av Kundens data i et strukturert, maskinlesbart format (JSON, SQL, CSV eller lignende)</li>
              <li>Slette eller anonymisere Kundens data innen 90 dager etter avtale oppsigelse, med mindre oppbevaring er juridisk påkrevd</li>
              <li>Bekrefte sletting skriftlig på forespørsel</li>
            </ul>
            <p className="mt-4">
              Merk at backup-data kan oppbevares i inntil 90 dager etter sletting før de permanent fjernes fra alle systemer.
              Suspensjon av Tjenester medfører ikke automatisk sletting—data vil oppbevares i samsvar med avtalt lagringstid
              eller til Kunden ber om sletting.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Ansvarsbegrensning og erstatning</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">10.1 Begrensning av ansvar</h3>
            <div className="bg-red-50 dark:bg-red-950 border-l-4 border-red-600 p-6 rounded">
              <h4 className="font-semibold mb-3">Viktig juridisk informasjon</h4>
              <p className="mb-3">
                I den grad det er tillatt i henhold til ufravikelig norsk lov, er Lomis&rsquo; samlede ansvar overfor Kunden for
                alle krav, tap, skader eller kostnader som oppstår i forbindelse med Tjenestene, uavhengig av årsak eller
                ansvarsgrunnlag (kontrakt, erstatning, uaktsomhet eller annet), begrenset som følger:
              </p>
              <p className="mb-2"><strong>For Prosjekter og engangsleveranser:</strong></p>
              <ul className="list-disc pl-6 space-y-1 mb-3">
                <li>100% av total betalt vederlag for relevant Prosjekt, minimum NOK 50 000, maksimum NOK 500 000</li>
              </ul>
              <p className="mb-2"><strong>For Serviceavtaler:</strong></p>
              <ul className="list-disc pl-6 space-y-1 mb-3">
                <li>Total betalt vederlag i de siste 12 månedene, minimum NOK 50 000, maksimum NOK 500 000</li>
              </ul>
              <p className="mb-2"><strong>For IP-indemnity (punkt 7.5):</strong></p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Opp til 2× den generelle ansvarscap ovenfor</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold mt-6 mb-3">10.2 Indirekte tap og følgeskader</h3>
            <p>
              Lomis er ikke ansvarlig for indirekte tap, følgeskader eller spesielle skader, inkludert men ikke begrenset til:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Tap av inntekt, fortjeneste eller forretning</li>
              <li>Tap av data, goodwill eller omdømme</li>
              <li>Driftsavbrudd eller forretningsforstyrrelser</li>
              <li>Tap av muligheter eller markedsandeler</li>
              <li>Kostnader ved innhenting av erstatningstjenester</li>
              <li>Krav fra tredjeparter (med unntak av IP-indemnity i punkt 7.5)</li>
            </ul>
            <p className="mt-4">
              Dette gjelder selv om Lomis har blitt informert om muligheten for slike tap.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">10.3 Unntak fra ansvarsbegrensning</h3>
            <p>
              Ansvarsbegrensningene ovenfor gjelder ikke for:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Skader forårsaket av grov uaktsomhet eller forsettlige handlinger fra Lomis&rsquo; side</li>
              <li>Personskader eller død</li>
              <li>Ansvar som ikke kan begrenses eller fraskrives i henhold til ufravikelig norsk lov</li>
              <li>Brudd på personvernlovgivningen som skyldes Lomis&rsquo; egne handlinger (ikke Kundens behandling av personopplysninger)</li>
              <li>IP-indemnity (som har egen cap, se punkt 7.5)</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">10.4 Kundens ansvar overfor Lomis (skadesløsholdelse)</h3>
            <p>
              Kunden forplikter seg til å holde Lomis, samt våre ansatte, partnere og leverandører, skadesløse for alle krav,
              tap, erstatningskrav, kostnader (inkludert rimelige advokatkostnader) og ansvar som oppstår som følge av:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Kundens brudd på disse Vilkårene</li>
              <li>Kundens Innhold, tredjepartselementer eller behandling av personopplysninger</li>
              <li>Kundens krenkelse av tredjeparts rettigheter (opphavsrett, varemerke, personvern, etc.)</li>
              <li>Kundens ulovlige bruk av Tjenestene</li>
              <li>Krav fra tredjeparter rettet mot Lomis som følge av Kundens handlinger</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">11. Oppsigelse og avslutning av avtale</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">11.1 Oppsigelse av Serviceavtaler</h3>
            <p>
              Løpende Serviceavtaler (hosting, vedlikehold, support) kan sies opp av begge parter med <strong>én måneds
              skriftlig varsel</strong> til den påfølgende månedens utløp, med mindre annen oppsigelsestid er avtalt skriftlig.
              For eksempel: Oppsigelse mottatt 15. januar vil tre i kraft 28. februar (eller 29. februar i skuddår).
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">11.2 Avslutning av Prosjekter med fast pris</h3>
            <p>
              Prosjekter med fast pris og definert Leveranse kan ikke sies opp før Prosjektet er fullført, med mindre begge
              parter er enige. Hvis Kunden ønsker å avslutte Prosjektet før ferdigstillelse, skal Kunden betale for alt arbeid
              utført frem til oppsigelsestidspunktet, pluss en rimelig kompensasjon for tapt fortjeneste (normalt 30% av
              gjenstående prosjektverdi).
            </p>
            <p className="mt-3">
              Ved avbrudd skal Lomis levere arbeidsresultat frem til avbruddsdato etter at betaling er mottatt (se punkt 7.7
              for IP-status ved avbrudd).
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">11.3 Lomis&rsquo; rett til umiddelbar oppsigelse</h3>
            <p>
              Lomis forbeholder seg retten til å si opp avtalen med umiddelbar virkning og stanse Tjenester hvis:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Kunden bryter vesentlige bestemmelser i disse Vilkårene og ikke retter forholdet innen 7 dager etter skriftlig varsel</li>
              <li>Kunden ikke betaler faktura innen 30 dager etter forfall, til tross for purring</li>
              <li>Kunden bruker Tjenestene til ulovlige formål, spam, malware-distribusjon eller andre ondsinnede aktiviteter</li>
              <li>Kundens Innhold bryter tredjeparts rettigheter eller norsk lov</li>
              <li>Kunden går konkurs, innleder gjeldsforhandlinger eller på annen måte blir insolvent</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">11.4 Konsekvenser av oppsigelse</h3>
            <p>
              Ved oppsigelse eller avslutning av avtalen:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Opphører Kundens tilgang til Plattformen og administrative verktøy</li>
              <li>Stopper hosting og drift av nettsiden ved avtalens utløp</li>
              <li>Vil Lomis tilby eksport av Kundens data (se punkt 9.4)</li>
              <li>Skal alle utestående faktura betales umiddelbart</li>
              <li>Beholder begge parter de rettigheter og forpliktelser som etter sin natur skal bestå etter oppsigelse (ansvarsbegrensninger, konfidensialitet, immaterielle rettigheter, skadesløsholdelse)</li>
            </ul>
            <p className="mt-4 text-sm">
              <strong>Viktig:</strong> Suspensjon av Tjenester medfører ikke automatisk sletting av data. Data vil oppbevares
              i samsvar med avtalt lagringstid eller inntil Kunden eksplisitt ber om sletting (se punkt 9.4).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">12. Force majeure</h2>
            <p>
              Ingen av partene skal holdes ansvarlig for manglende oppfyllelse av forpliktelser i den grad dette skyldes
              forhold utenfor partens rimelige kontroll (&ldquo;Force majeure&rdquo;), inkludert men ikke begrenset til:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Naturkatastrofer (jordskjelv, flom, storm, brann, etc.)</li>
              <li>Krig, terrorisme, opprør eller borgerkrig</li>
              <li>Streik, lockout eller andre arbeidskonflikter (også hos tredjeparter)</li>
              <li>Myndighetspålegg, lover eller reguleringer som gjør oppfyllelse umulig</li>
              <li>Svikt i offentlig infrastruktur (strømbrudd, internettforbindelse, telekomnett)</li>
              <li>Cyberangrep som DDoS, hacking eller ransomware som påvirker Lomis eller våre leverandører</li>
              <li>Pandemier eller epidemier som vesentlig påvirker vår evne til å levere Tjenester</li>
            </ul>
            <p className="mt-4">
              Parten som påberoper seg force majeure skal varsle den andre parten umiddelbart, og forpliktelsene suspenderes
              i den tid force majeure-situasjonen varer. Hvis force majeure varer i mer enn 60 dager, har begge parter rett
              til å si opp avtalen med umiddelbar virkning uten ansvar for den andre part.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">13. Gjeldende lov, jurisdiksjon og tvisteløsning</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">13.1 Gjeldende lov</h3>
            <p>
              Disse Vilkårene og alle avtaler mellom Lomis og Kunden er underlagt og skal tolkes i samsvar med
              <strong> norsk lov</strong>, uten hensyn til lovvalgsprinsipper.
            </p>
            <p className="mt-3">
              <strong>For forbrukere:</strong> Forbrukerkunder (privatpersoner som handler utenfor næringsvirksomhet) har
              rettigheter i henhold til forbrukerkjøpsloven og angrerettloven som ufravikelig rett. Disse Vilkårene begrenser
              ikke forbrukeres lovfestede rettigheter. Forbrukere har 14 dagers angrerett på digitale tjenester som ikke er
              påbegynt etter uttrykkelig forhåndssamtykke.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">13.2 Forliksløsning</h3>
            <p>
              I tilfelle tvist, uenighet eller krav som oppstår i forbindelse med disse Vilkårene eller Tjenestene, skal
              partene først forsøke å løse tvisten i minnelighet gjennom direkte forhandlinger i god tro. Begge parter
              forplikter seg til å delta i minst ett møte eller videokonferanse for å forsøke å finne en løsning.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">13.3 Verneting og domstolsbehandling</h3>
            <p>
              Hvis minnelig løsning ikke oppnås innen 30 dager, skal tvisten avgjøres av norske domstoler. For bedriftskunder
              er <strong>tingretten i Bergen (Hordaland tingrett)</strong> avtalt som eksklusivt verneting.
            </p>
            <p className="mt-4">
              <strong>Forbrukere:</strong> Forbrukere kan ikke fraskrives retten til å bringe saken inn for tingretten
              i sitt hjemdistrikt. Forbrukere kan også klage til Forbrukerrådet, Forbrukertilsynet eller bruke Forbrukertvistutvalget
              for tvisteløsning.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">13.4 Voldgift (valgfritt for B2B)</h3>
            <p>
              Bedriftskunder og Lomis kan når som helst bli enige om å løse tvisten gjennom voldgift i henhold til
              Voldgiftsloven, med voldgiftssted i Bergen, Norge. Voldgiftsavtale må inngås skriftlig av begge parter
              etter at tvisten har oppstått.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">14. Endringer i vilkårene</h2>
            <p>
              Lomis forbeholder seg retten til å endre, oppdatere eller erstatte disse Vilkårene for å reflektere endringer
              i våre tjenester, lovgivning eller forretningspraksis. Vesentlige endringer vil bli kommunisert til Kunden via:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>E-post til Kundens registrerte e-postadresse</li>
              <li>Tydelig varsel på vår nettside</li>
              <li>Melding i administrasjonspanelet (hvis relevant)</li>
            </ul>
            <p className="mt-4">
              Endringer trer i kraft <strong>minimum 30 dager</strong> etter at varsel er sendt, med mindre endringen skyldes
              juridiske krav som krever umiddelbar implementering. Hvis Kunden ikke aksepterer de endrede Vilkårene, har
              Kunden rett til å si opp avtalen i henhold til punkt 11, med virkning før de nye Vilkårene trer i kraft.
            </p>
            <p className="mt-4">
              Fortsatt bruk av Tjenestene etter at de endrede Vilkårene har trådt i kraft, betyr at Kunden aksepterer de
              nye Vilkårene. Dato for siste oppdatering fremgår øverst i dette dokumentet.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">15. Diverse bestemmelser</h2>

            <h3 className="text-xl font-semibold mt-6 mb-3">15.1 Fullstendig avtale</h3>
            <p>
              Disse Vilkårene, sammen med eventuelle tilleggsavtaler, tilbud, spesifikasjoner og refererte dokumenter
              (som personvernerklæring og databehandleravtale), utgjør den fullstendige avtalen mellom partene og
              erstatter alle tidligere muntlige eller skriftlige avtaler, forståelser eller kommunikasjon angående Tjenestene.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">15.2 Delbarhet</h3>
            <p>
              Hvis noen bestemmelse i disse Vilkårene blir funnet ugyldig, ulovlig eller ikke håndhevbar av en domstol,
              skal de øvrige bestemmelsene fortsatt være i full kraft og virkning. Den ugyldige bestemmelsen skal erstattes
              av en gyldig bestemmelse som i størst mulig grad reflekterer partenes opprinnelige intensjon.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">15.3 Ingen fraskrivelse</h3>
            <p>
              Unnlatelse fra Lomis av å håndheve noen rettighet eller bestemmelse i disse Vilkårene skal ikke anses som en
              fraskrivelse av slik rettighet eller bestemmelse. Fraskrivelse av rettigheter må skje skriftlig for å være gyldig.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">15.4 Overdragelse</h3>
            <p>
              Kunden kan ikke overdra eller overføre avtalen eller noen rettigheter eller forpliktelser under disse Vilkårene
              til tredjeparter uten Lomis&rsquo; forutgående skriftlige samtykke. Lomis kan fritt overdra avtalen til et tilknyttet
              selskap eller ved salg av virksomheten, med varsel til Kunden.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">15.5 Varsler og kommunikasjon</h3>
            <p>
              All juridisk kommunikasjon, varsler og erklæringer skal sendes skriftlig via e-post eller anbefalt post til:
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded mt-3">
              <p><strong>For Lomis:</strong></p>
              <p>E-post: <a href="mailto:hello@lomis.no" className="text-primary hover:underline">hello@lomis.no</a></p>
              <p>Postadresse: Ruud Digital Solutions, Straume, Norge</p>
            </div>
            <p className="mt-3">
              Varsler sendt per e-post til partenes registrerte e-postadresser anses mottatt ved sending, med mindre
              avsender mottar feilmelding. Varsler sendt med anbefalt post anses mottatt 5 virkedager etter avsending.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">15.6 Tredjepartsrettigheter</h3>
            <p>
              Disse Vilkårene er kun til fordel for partene og deres arvinger og tillatelige etterfølgere. Ingen tredjeparter
              har rett til å håndheve noen bestemmelser i disse Vilkårene.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">15.7 Språk</h3>
            <p>
              Disse Vilkårene er utarbeidet på norsk. Ved eventuelle oversettelser til andre språk skal den norske versjonen
              være gjeldende i tilfelle motstrid eller uklarhet.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">16. Kontaktinformasjon</h2>
            <p>
              For spørsmål om disse Vilkårene, våre Tjenester eller avtaleforhold, vennligst kontakt oss:
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg mt-4">
              <h3 className="text-lg font-semibold mb-3">Lomis (Ruud Digital Solutions)</h3>
              <ul className="list-none space-y-2">
                <li><strong>E-post:</strong> <a href="mailto:hello@lomis.no" className="text-primary hover:underline">hello@lomis.no</a></li>
                <li><strong>Selskap:</strong> Ruud Digital Solutions</li>
                <li><strong>Organisasjonsnummer:</strong> 932 375 311</li>
                <li><strong>Adresse:</strong> Straume, Norge</li>
                <li><strong>Nettside:</strong> <a href="https://lomis.no" className="text-primary hover:underline">lomis.no</a></li>
              </ul>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Ved å bruke Lomis sine Tjenester bekrefter du at du har lest, forstått og aksepterer disse Vilkårene i sin helhet.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
