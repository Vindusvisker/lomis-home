import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Personvernerklæring | Lomis',
  description: 'Personvernerklæring for Lomis - hvordan vi samler inn og behandler dine personopplysninger i samsvar med GDPR',
}

export default function PrivacyPage() {
  return (
    <div className="container py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Personvernerklæring</h1>
        <p className="text-muted-foreground mb-8">Sist oppdatert: {new Date().toLocaleDateString('nb-NO')}</p>

        <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Innledning og virkeområde</h2>
            <p>
              Lomis respekterer ditt personvern og er forpliktet til å beskytte dine personopplysninger i henhold til
              EU-forordning 2016/679 (General Data Protection Regulation, heretter &ldquo;GDPR&rdquo;) og norsk personopplysningslov.
              Denne personvernerklæringen utgjør en integrert del av våre leveransevilkår og gjelder for all behandling
              av personopplysninger som skjer i forbindelse med bruk av våre tjenester.
            </p>
            <p className="mt-4">
              Erklæringen beskriver hvilke personopplysninger vi samler inn, hvordan vi behandler dem, hvilke rettigheter
              du har, og hvordan vi oppfyller våre forpliktelser som behandlingsansvarlig.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Behandlingsansvarlig</h2>
            <p>
              <strong>Ruud Digital Solutions</strong> (organisasjonsnummer 932 375 311), som driver under merkevarenavnet
              <strong> Lomis</strong>, er behandlingsansvarlig for behandling av personopplysninger som beskrevet i denne
              erklæringen. Vi er ansvarlige for at behandlingen skjer i samsvar med gjeldende personvernlovgivning.
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg mt-4">
              <h3 className="text-lg font-semibold mb-3">Kontaktinformasjon:</h3>
              <ul className="list-none space-y-2">
                <li><strong>E-post:</strong> <a href="mailto:hello@lomis.no" className="text-primary hover:underline">hello@lomis.no</a></li>
                <li><strong>Selskap:</strong> Ruud Digital Solutions</li>
                <li><strong>Adresse:</strong> Straume, Norge</li>
                <li><strong>Org.nr:</strong> 932 375 311</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Hvilke personopplysninger vi samler inn</h2>
            <p>
              Vi samler inn og behandler kun personopplysninger som er nødvendige for å levere våre tjenester,
              oppfylle avtaleforpliktelser, eller som vi er juridisk forpliktet til å samle inn.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">3.1 Informasjon du oppgir direkte</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Kontaktinformasjon:</strong> Navn, e-postadresse, telefonnummer, postadresse</li>
              <li><strong>Bedriftsinformasjon:</strong> Firmanavn, organisasjonsnummer, kontaktpersoner, faktureringsadresse</li>
              <li><strong>Prosjektrelatert informasjon:</strong> Beskrivelser av krav, ønsker, budsjett, fremdriftsrapporter og annen informasjon relatert til ditt prosjekt eller oppdrag</li>
              <li><strong>Kommunikasjon:</strong> Innhold i e-poster, meldinger, chat-samtaler, møtenotater og annen korrespondanse med oss</li>
              <li><strong>Betalingsinformasjon:</strong> Fakturadetaljer, betalingshistorikk (faktiske betalingsdata håndteres av vår betalingsleverandør)</li>
              <li><strong>Tilbakemeldinger og henvendelser:</strong> Innhold i kontaktskjemaer, supporthenvendelser og tilbakemeldinger</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">3.2 Informasjon vi samler inn automatisk</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Teknisk informasjon:</strong> IP-adresse, nettlesertype og -versjon, operativsystem, enhetsinformasjon, skjermoppløsning</li>
              <li><strong>Bruksdata:</strong> Sidevisninger, klikk, navigasjonsmønstre, tid brukt på siden, henvisende nettsteder, søkeord</li>
              <li><strong>Loggdata:</strong> Tidsstempler for handlinger, feilmeldinger og systemhendelser</li>
              <li><strong>Analyseinformasjon:</strong> Aggregerte data om hvordan brukere interagerer med våre tjenester</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">3.3 Cookies og sporingsteknologi</h3>
            <p>
              Vi bruker cookies og lignende teknologier for å forbedre brukeropplevelsen og analysere bruksmønstre.
              For detaljert informasjon om hvilke cookies vi bruker og hvordan du kan administrere disse, se vår
              <a href="/cookies" className="text-primary hover:underline"> cookiepolicy</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Formål med behandlingen og rettslig grunnlag</h2>
            <p>
              Vi behandler personopplysninger for følgende formål, med tilhørende rettslig grunnlag i henhold til GDPR artikkel 6:
            </p>

            <div className="space-y-6 mt-4">
              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">Tjenesteyting og kontraktsoppfyllelse</h4>
                <p className="text-sm mt-2">
                  <strong>Formål:</strong> Levere og administrere våre tjenester, inkludert webutvikling, hosting, vedlikehold,
                  teknisk support og andre avtalte tjenester.
                  <br />
                  <strong>Rettslig grunnlag:</strong> Kontraktsoppfyllelse (GDPR art. 6.1.b) - Behandlingen er nødvendig for å
                  oppfylle en avtale med deg.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">Kundesupport og kommunikasjon</h4>
                <p className="text-sm mt-2">
                  <strong>Formål:</strong> Svare på henvendelser, gi teknisk support, løse problemer, sende oppdateringer om
                  prosjekter og tjenester.
                  <br />
                  <strong>Rettslig grunnlag:</strong> Kontraktsoppfyllelse (GDPR art. 6.1.b) og legitim interesse (GDPR art. 6.1.f)
                  - Det er nødvendig for å yte god kundeservice.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">Fakturering og regnskapsføring</h4>
                <p className="text-sm mt-2">
                  <strong>Formål:</strong> Håndtere betalinger, utstede fakturaer, føre regnskap, og oppfylle bokføringskrav.
                  <br />
                  <strong>Rettslig grunnlag:</strong> Kontraktsoppfyllelse (GDPR art. 6.1.b) og rettslig forpliktelse (GDPR art. 6.1.c)
                  - Vi er juridisk forpliktet til å oppbevare regnskapsdata i henhold til bokføringsloven.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">Forbedring og analyse</h4>
                <p className="text-sm mt-2">
                  <strong>Formål:</strong> Analysere og forbedre våre tjenester, utvikle nye funksjoner, optimalisere brukeropplevelsen.
                  <br />
                  <strong>Rettslig grunnlag:</strong> Legitim interesse (GDPR art. 6.1.f) - Vi har en berettiget interesse i å
                  forbedre våre tjenester for å tilby best mulig opplevelse.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">Markedsføring og nyhetsbrev</h4>
                <p className="text-sm mt-2">
                  <strong>Formål:</strong> Sende nyhetsbrev, produktoppdateringer, tilbud og markedsføringsmateriell.
                  <br />
                  <strong>Rettslig grunnlag:</strong> Samtykke (GDPR art. 6.1.a) - Vi sender kun markedsføring til deg hvis du
                  har gitt uttrykkelig samtykke. Du kan når som helst trekke tilbake samtykket.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold">Juridiske forpliktelser og rettshåndhevelse</h4>
                <p className="text-sm mt-2">
                  <strong>Formål:</strong> Oppfylle lovpålagte krav, håndtere juridiske krav, beskytte våre rettigheter og eiendom.
                  <br />
                  <strong>Rettslig grunnlag:</strong> Rettslig forpliktelse (GDPR art. 6.1.c) og legitim interesse (GDPR art. 6.1.f).
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Databehandlere og deling av personopplysninger</h2>
            <p>
              Vi benytter oss av tredjepartsleverandører (databehandlere) for å levere våre tjenester.
              Alle databehandlere er nøye utvalgt og har inngått databehandleravtaler med oss i samsvar med GDPR artikkel 28.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">5.1 Våre databehandlere</h3>
            <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">Vercel Inc.</h4>
                <p className="text-sm mt-1">
                  <strong>Formål:</strong> Hosting og serverinfrastruktur for nettsider og applikasjoner
                  <br />
                  <strong>Lokasjon:</strong> USA (med servere i EU/EØS)
                  <br />
                  <strong>Sikring:</strong> EU-godkjente standardavtaler
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">Neon Database (Neon Postgres)</h4>
                <p className="text-sm mt-1">
                  <strong>Formål:</strong> Databaseløsning for lagring av innhold og data
                  <br />
                  <strong>Lokasjon:</strong> EU/EØS
                  <br />
                  <strong>Sikring:</strong> ISO 27001-sertifisert, kryptering i ro og transit
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">Vercel Blob Storage</h4>
                <p className="text-sm mt-1">
                  <strong>Formål:</strong> Lagring av filer, bilder og medieinnhold
                  <br />
                  <strong>Lokasjon:</strong> Globalt distribuert, primært EU/EØS
                  <br />
                  <strong>Sikring:</strong> Kryptering og tilgangskontroll
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">PostHog</h4>
                <p className="text-sm mt-1">
                  <strong>Formål:</strong> Analyseløsning for bruksstatistikk og produktforbedring
                  <br />
                  <strong>Lokasjon:</strong> EU/EØS (self-hosted mulighet)
                  <br />
                  <strong>Sikring:</strong> Cookiefri analyse, anonymisering av IP-adresser
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded">
                <h4 className="font-semibold">Stripe, Inc.</h4>
                <p className="text-sm mt-1">
                  <strong>Formål:</strong> Betalingsløsning for fakturering og transaksjoner
                  <br />
                  <strong>Lokasjon:</strong> USA (med europeiske servere)
                  <br />
                  <strong>Sikring:</strong> PCI DSS Level 1-sertifisert, EU-godkjente standardavtaler
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mt-6 mb-3">5.2 Når vi deler personopplysninger</h3>
            <p>Vi deler kun personopplysninger med tredjeparter i følgende situasjoner:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Med databehandlere:</strong> Som beskrevet ovenfor, for å levere våre tjenester</li>
              <li><strong>Ved juridiske krav:</strong> Når det kreves av lov, rettskjennelse, eller offentlig myndighet</li>
              <li><strong>Ved forretningsoverføring:</strong> Hvis Lomis selges eller fusjoneres med et annet selskap (du vil bli varslet i forkant)</li>
              <li><strong>Med ditt samtykke:</strong> Når du har gitt uttrykkelig samtykke til deling med spesifikke tredjeparter</li>
            </ul>
            <p className="mt-4 font-semibold">
              Vi selger aldri dine personopplysninger til tredjeparter for markedsføringsformål.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">5.3 Ansvarsbegrensning for tredjeparts nedetid</h3>
            <p>
              Lomis benytter anerkjente tredjepartsleverandører for hosting, database og infrastruktur. Vi kan ikke holdes
              juridisk eller økonomisk ansvarlig for driftsstans, datatap eller sikkerhetshendelser som skyldes feil hos
              tredjepartsleverandør, inkludert men ikke begrenset til Vercel, Neon, Stripe eller andre nevnte tjenester.
              Vi jobber kontinuerlig for å velge pålitelige leverandører med høy oppetid og robuste sikkerhetsrutiner.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Kundens ansvar for innhold og personopplysninger</h2>
            <div className="bg-yellow-50 dark:bg-yellow-950 border-l-4 border-yellow-600 p-6 rounded">
              <h3 className="text-lg font-semibold mb-3">Viktig informasjon om ansvar</h3>
              <p className="mb-4">
                Lomis leverer teknisk plattform, drift og infrastruktur for nettsider og applikasjoner.
                <strong> Kunden er selv behandlingsansvarlig</strong> for innhold, data og personopplysninger som publiseres
                eller samles inn via kundens nettside eller applikasjon.
              </p>
              <p className="mb-4">Dette innebærer at kunden har ansvar for:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Alt innhold som publiseres på nettsiden (tekster, bilder, videoer, nedlastbare filer, etc.)</li>
                <li>Personopplysninger som samles inn via kontaktskjemaer, nyhetsbrev-påmelding, kommentarfelt eller andre funksjoner</li>
                <li>At innsamling og behandling av personopplysninger skjer i samsvar med GDPR og norsk personopplysningslov</li>
                <li>Å ha gyldig rettslig grunnlag for behandling av personopplysninger (samtykke, avtale, etc.)</li>
                <li>Å informere sine brukere om hvilke personopplysninger som samles inn og hvorfor (via egen personvernerklæring)</li>
                <li>Å implementere nødvendige samtykkeløsninger (f.eks. cookie-banner) hvis relevant</li>
                <li>Å respektere registrertes rettigheter (innsyn, sletting, retting, etc.)</li>
                <li>At innhold ikke bryter opphavsrett, varemerkerettigheter eller andre immaterielle rettigheter</li>
                <li>At innhold ikke er ulovlig, krenkende, ærekrenkende, hatefullt eller på annen måte i strid med norsk lov</li>
              </ul>
              <p className="mt-4">
                Lomis fungerer som <strong>databehandler</strong> for teknisk lagring og prosessering av data, men har ikke
                ansvar for kundens bruk av plattformen eller hvordan kunden behandler personopplysninger. Kunden forplikter
                seg til å fritas Lomis for ethvert ansvar som oppstår som følge av kundens behandling av personopplysninger
                eller publisering av ulovlig innhold.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Lagringstid for personopplysninger</h2>
            <p>
              Vi lagrer personopplysninger bare så lenge det er nødvendig for de formålene de ble samlet inn for,
              eller så lenge vi er juridisk forpliktet til å oppbevare dem.
            </p>
            <div className="space-y-3 mt-4">
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Kundedata og avtaler:</span>
                <span>I avtalens varighet + 5 år (i henhold til bokføringsloven § 13)</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Regnskapsdata:</span>
                <span>5 år fra regnskapsårets slutt (lovpålagt oppbevaringsplikt)</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Kommunikasjon og e-post:</span>
                <span>Så lenge det er relevant for kundeforholdet, typisk opptil 3 år etter avtalens slutt</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Markedsføring og nyhetsbrev:</span>
                <span>Inntil du trekker tilbake samtykket eller ber om sletting</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Analyseinformasasjon:</span>
                <span>Aggregerte og anonymiserte data kan oppbevares på ubestemt tid</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-semibold min-w-[180px]">Loggdata:</span>
                <span>Typisk 90 dager, med mindre lengre oppbevaring er nødvendig for sikkerhet eller feilsøking</span>
              </div>
            </div>
            <p className="mt-4">
              Når lagringsperioden utløper, slettes eller anonymiseres personopplysningene på en sikker måte.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Dine rettigheter i henhold til GDPR</h2>
            <p>
              Som registrert har du omfattende rettigheter i henhold til GDPR. Du kan når som helst utøve disse rettighetene
              ved å kontakte oss på <a href="mailto:hello@lomis.no" className="text-primary hover:underline">hello@lomis.no</a>.
            </p>

            <div className="space-y-4 mt-6">
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold">Rett til innsyn (GDPR art. 15)</h4>
                <p className="text-sm mt-1">
                  Du har rett til å få bekreftet hvorvidt vi behandler personopplysninger om deg, og i så fall få innsyn i
                  opplysningene samt informasjon om hvordan de behandles.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold">Rett til retting (GDPR art. 16)</h4>
                <p className="text-sm mt-1">
                  Du har rett til å få rettet uriktige personopplysninger om deg selv, samt å få ufullstendige opplysninger
                  supplert.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold">Rett til sletting (&ldquo;Retten til å bli glemt&rdquo;, GDPR art. 17)</h4>
                <p className="text-sm mt-1">
                  Du har rett til å få slettet personopplysninger om deg selv dersom vilkårene i GDPR er oppfylt. Merk at
                  vi kan være forpliktet til å oppbevare enkelte opplysninger på grunn av juridiske forpliktelser (f.eks.
                  regnskapsdata i 5 år).
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold">Rett til begrensning av behandling (GDPR art. 18)</h4>
                <p className="text-sm mt-1">
                  Du har under visse omstendigheter rett til å kreve at behandlingen av dine personopplysninger begrenses,
                  f.eks. hvis du bestrider riktigheten av opplysningene.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold">Rett til dataportabilitet (GDPR art. 20)</h4>
                <p className="text-sm mt-1">
                  Du har rett til å motta dine personopplysninger i et strukturert, alminnelig anvendt og maskinlesbart
                  format, og til å overføre disse til en annen behandlingsansvarlig. Dette gjelder opplysninger du selv
                  har gitt oss og som behandles automatisk basert på samtykke eller avtale.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold">Rett til å protestere (GDPR art. 21)</h4>
                <p className="text-sm mt-1">
                  Du har rett til å protestere mot behandling av personopplysninger som er basert på legitim interesse eller
                  utførelse av oppgave i allmennhetens interesse. Du kan også når som helst protestere mot behandling til
                  direkte markedsføringsformål.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold">Rett til å trekke tilbake samtykke (GDPR art. 7.3)</h4>
                <p className="text-sm mt-1">
                  Når behandlingen er basert på samtykke, har du rett til å trekke tilbake samtykket når som helst.
                  Tilbaketrekning påvirker ikke lovligheten av behandlingen basert på samtykke før det ble trukket tilbake.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold">Rett til å klage til tilsynsmyndighet (GDPR art. 77)</h4>
                <p className="text-sm mt-1">
                  Du har rett til å klage til Datatilsynet hvis du mener vi behandler dine personopplysninger i strid med
                  personvernlovgivningen. Kontaktinformasjon: <a href="https://www.datatilsynet.no" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.datatilsynet.no</a>
                </p>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-6 rounded-lg mt-6">
              <h4 className="font-semibold mb-2">Slik utøver du dine rettigheter</h4>
              <p>
                For å utøve noen av rettighetene ovenfor, send en e-post til{' '}
                <a href="mailto:hello@lomis.no" className="text-primary hover:underline">hello@lomis.no</a> med beskrivelse
                av hvilken rett du ønsker å utøve. Vi vil svare på din henvendelse innen 30 dager, og kan be om identitetsbekreftelse
                for å sikre at vi ikke utleverer informasjon til feil person.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">9. Sikkerhetstiltak og datasikkerhet</h2>
            <p>
              Vi tar datasikkerhet på alvor og har implementert en rekke tekniske og organisatoriske sikkerhetstiltak for å
              beskytte dine personopplysninger mot utilsiktet eller ulovlig tilintetgjørelse, tap, endring, uautorisert
              utlevering eller tilgang.
            </p>

            <h3 className="text-xl font-semibold mt-6 mb-3">9.1 Tekniske sikkerhetstiltak</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Kryptering:</strong> All data krypteres under overføring (TLS 1.2 eller nyere) og i ro (AES-256 eller tilsvarende)</li>
              <li><strong>Tilgangskontroll:</strong> Strengt begrenset tilgang til personopplysninger basert på behov (least privilege-prinsippet)</li>
              <li><strong>Autentisering:</strong> Flerfaktorautentisering (MFA) for administrative tilganger</li>
              <li><strong>Sikre backuprutiner:</strong> Automatiserte daglige sikkerhetskopier med kryptering og geografisk redundans</li>
              <li><strong>Logging og overvåkning:</strong> Kontinuerlig overvåkning av sikkerhetshendelser og automatiserte varsler</li>
              <li><strong>Sikkerhetsoppdateringer:</strong> Regelmessige oppdateringer av systemer, biblioteker og avhengigheter</li>
              <li><strong>Penetrasjonstesting:</strong> Periodiske sikkerhetstester og sårbarhetsscanning</li>
              <li><strong>DDoS-beskyttelse:</strong> Beskyttelse mot tjenestenektangrep via infrastrukturleverandør</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">9.2 Organisatoriske sikkerhetstiltak</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Databehandleravtaler:</strong> Skriftlige avtaler med alle tredjepartsleverandører som behandler personopplysninger</li>
              <li><strong>Opplæring:</strong> Regelmessig opplæring av ansatte i personvern og datasikkerhet</li>
              <li><strong>Personvernvurderinger:</strong> Systematisk vurdering av personvernkonsekvenser ved nye funksjoner eller endringer</li>
              <li><strong>Incident response-plan:</strong> Etablerte prosedyrer for håndtering av sikkerhetshendelser</li>
              <li><strong>Privacy by design:</strong> Personvern integreres i systemutvikling fra starten av</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Databrudd og varslingsprosedyrer</h2>
            <p>
              Ved mistanke om eller bekreftet databrudd (personvernbrudd) som kan medføre risiko for de registrertes
              rettigheter og friheter, vil Lomis følge disse prosedyrene:
            </p>

            <div className="bg-red-50 dark:bg-red-950 border-l-4 border-red-600 p-6 rounded mt-4">
              <h3 className="text-lg font-semibold mb-3">Varsling ved databrudd</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Til Datatilsynet:</strong> Melding sendes innen 72 timer etter at vi ble kjent med bruddet,
                  i henhold til GDPR artikkel 33. Meldingen vil inneholde beskrivelse av hendelsen, konsekvenser,
                  og tiltak som er iverksatt.
                </li>
                <li>
                  <strong>Til berørte kunder:</strong> Hvis bruddet kan medføre høy risiko for fysiske personers rettigheter
                  og friheter, vil vi varsle berørte kunder uten ugrunnet opphold, i henhold til GDPR artikkel 34.
                </li>
                <li>
                  <strong>Dokumentasjon:</strong> Alle databrudd dokumenteres, inkludert fakta, konsekvenser og
                  korrigerende tiltak, uavhengig av om melding til Datatilsynet er påkrevd.
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">11. Overføring til land utenfor EU/EØS</h2>
            <p>
              Vi lagrer primært personopplysninger på servere lokalisert i EU/EØS-området. I enkelte tilfeller kan data
              overføres til eller behandles i land utenfor EU/EØS (tredjeland) som ikke har et tilstrekkelig beskyttelsesnivå
              anerkjent av EU-kommisjonen.
            </p>
            <p className="mt-4">
              Når slik overføring finner sted, sikrer vi at overføringen skjer i samsvar med GDPR kapittel V, ved å benytte
              ett eller flere av følgende verktøy:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>EU-kommisjonens standardavtaler (SCC):</strong> Juridisk bindende avtaler godkjent av EU-kommisjonen</li>
              <li><strong>Adequacy decisions:</strong> Overføring til land som EU-kommisjonen har anerkjent som har tilstrekkelig beskyttelsesnivå</li>
              <li><strong>Sertifiseringsmekanismer:</strong> Leverandører sertifisert under anerkjente personvernrammer</li>
              <li><strong>Ditt uttrykkelige samtykke:</strong> Når det er hensiktsmessig og etter klar informasjon om risikoene</li>
            </ul>
            <p className="mt-4">
              For mer informasjon om hvilke sikkerhetstiltak som er på plass for spesifikke overføringer, kontakt oss på{' '}
              <a href="mailto:hello@lomis.no" className="text-primary hover:underline">hello@lomis.no</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">12. Personopplysninger om barn</h2>
            <p>
              Våre tjenester er ikke rettet mot eller beregnet for barn under 16 år. Vi samler ikke bevisst inn
              personopplysninger fra barn uten samtykke fra forelder eller foresatt. Hvis vi oppdager at vi har samlet
              inn personopplysninger fra et barn under 16 år uten gyldig samtykke, vil vi slette disse opplysningene
              umiddelbart.
            </p>
            <p className="mt-4">
              Hvis du er forelder eller foresatt og mener at ditt barn har gitt oss personopplysninger, vennligst
              kontakt oss på <a href="mailto:hello@lomis.no" className="text-primary hover:underline">hello@lomis.no</a>
              så vi kan slette informasjonen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">13. Automatiserte avgjørelser og profilering</h2>
            <p>
              Vi benytter ikke automatiserte avgjørelser (inkludert profilering) som har rettslige konsekvenser for deg
              eller som på tilsvarende måte har betydelig innvirkning på deg, i samsvar med GDPR artikkel 22.
            </p>
            <p className="mt-4">
              Vi kan bruke aggregerte og anonymiserte data for å analysere bruksmønstre og forbedre våre tjenester,
              men disse dataene kan ikke knyttes tilbake til enkeltpersoner.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">14. Endringer i personvernerklæringen</h2>
            <p>
              Vi forbeholder oss retten til å oppdatere eller endre denne personvernerklæringen fra tid til annen for
              å reflektere endringer i våre praksiser, tjenester eller juridiske krav. Når vi gjør vesentlige endringer,
              vil vi varsle deg på følgende måter:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>E-post til den registrerte adressen i vår database (for eksisterende kunder)</li>
              <li>Tydelig melding på vår nettside i minimum 30 dager før endringene trer i kraft</li>
              <li>Oppdatering av &ldquo;Sist oppdatert&rdquo;-datoen øverst i denne erklæringen</li>
            </ul>
            <p className="mt-4">
              Vi oppfordrer deg til å gjennomgå denne personvernerklæringen regelmessig for å holde deg informert om
              hvordan vi beskytter dine personopplysninger. Din fortsatte bruk av våre tjenester etter at endringer er
              publisert vil bli betraktet som aksept av endringene.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">15. Kontaktinformasjon</h2>
            <p>
              For spørsmål om denne personvernerklæringen, våre personvernpraksiser, eller for å utøve dine rettigheter,
              vennligst kontakt oss:
            </p>
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg mt-4">
              <h3 className="text-lg font-semibold mb-3">Lomis (Ruud Digital Solutions)</h3>
              <ul className="list-none space-y-2">
                <li><strong>E-post:</strong> <a href="mailto:hello@lomis.no" className="text-primary hover:underline">hello@lomis.no</a></li>
                <li><strong>Postadresse:</strong> Ruud Digital Solutions, Straume, Norge</li>
                <li><strong>Org.nr:</strong> 932 375 311</li>
              </ul>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-6 rounded-lg mt-6">
              <h4 className="font-semibold mb-2">Klage til Datatilsynet</h4>
              <p>
                Hvis du mener at vår behandling av personopplysninger ikke stemmer overens med det vi har beskrevet her,
                eller at vi på andre måter bryter personvernlovgivningen, kan du klage til Datatilsynet:
              </p>
              <ul className="list-none space-y-2 mt-3">
                <li><strong>Nettside:</strong> <a href="https://www.datatilsynet.no" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.datatilsynet.no</a></li>
                <li><strong>E-post:</strong> <a href="mailto:postkasse@datatilsynet.no" className="text-primary hover:underline">postkasse@datatilsynet.no</a></li>
                <li><strong>Telefon:</strong> +47 22 39 69 00</li>
                <li><strong>Postadresse:</strong> Datatilsynet, Postboks 458 Sentrum, 0105 Oslo</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
