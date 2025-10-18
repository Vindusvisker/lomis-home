# Lomis - Komplett Dokumentasjon

> Generert: 2025-10-18
> Basert på kodebase-analyse av lomis-home prosjektet

---

## 📋 Innholdsfortegnelse

1. [Hva er Lomis?](#hva-er-lomis)
2. [Forretningsmodell](#forretningsmodell)
3. [Tjenester og Priser](#tjenester-og-priser)
4. [Teknisk Arkitektur](#teknisk-arkitektur)
5. [Prosjektstruktur](#prosjektstruktur)
6. [Statiske Sider](#statiske-sider)
7. [Data Modeller](#data-modeller)
8. [Funksjoner](#funksjoner)
9. [Reseller Program](#reseller-program)
10. [Om Grunnleggeren](#om-grunnleggeren)
11. [FAQ og Nøkkelmeldinger](#faq-og-nøkkelmeldinger)
12. [Deployment](#deployment)

---

## 🎯 Hva er Lomis?

**Lomis** er en norsk nettdesign- og website-as-a-service (SaaS) plattform grunnlagt av Marcus Ruud.

### Nøkkelinformasjon
- **Grunnlagt**: ~3 års erfaring
- **Grunnlegger**: Marcus Ruud (Fullstack-utvikler)
- **Lokasjon**: Norge
- **Forretningsmodell**: Abonnementsbasert SaaS (månedlig eller årlig fakturering)
- **Kjerneløfte**: "Vi får bedriften din på nett"

### Unique Value Proposition
- ⚡ Rask levering (1 uke omløpstid)
- 💰 Rimelig abonnementsmodell (fra 150kr/mnd i 3 måneder)
- 📦 Alt-inkludert-pris: hosting, sikkerhet, støtte
- 🚀 Moderne teknologi (Next.js + Payload CMS vs tradisjonell WordPress)
- 👨‍💻 Direkte tilgang til utvikler (Marcus), ikke mellomledd
- 🔓 Ingen bindingstid - 1 måned oppsigelse

**Hovedløftet**: Leverer profesjonelle nettsider på 1 uke uten oppstartskostnader, alt inkludert i én pris.

---

## 💼 Forretningsmodell

### Målgruppe
- Små til mellomstore bedrifter i Norge
- Bedrifter som trenger profesjonell nettside uten store investeringer
- Bedrifter som ønsker moderne teknologi uten teknisk kompleksitet
- Konsulenter og byråer (gjennom reseller-programmet)

### Konkurransefortrinn
1. **Pris**: Abonnement (fra 899kr/mnd) vs byrå (15-30k oppstartskostnad)
2. **Teknologi**: Next.js + Payload CMS vs WordPress/Elementor
3. **Service**: Direkte med utvikler vs via salgsrepresentant
4. **Fleksibilitet**: 1 måned oppsigelse vs binding
5. **Helhetlig**: Alt inkludert vs ekstra kostnader for hosting/sikkerhet

---

## 🛍️ Tjenester og Priser

### Hovedtjenester

#### 1. Nettdesign
Profesjonelle nettsider skreddersydd for bedrifter.

**Funksjoner**:
- Moderne design
- Responsivt (mobil, nettbrett, PC)
- Rask lasting
- SEO-optimalisert
- Moderne teknologi
- Enkelt å administrere med CMS

**Lokasjon**: `src/app/(frontend)/services/webdesign/page.tsx`

---

#### 2. Drift og Vedlikehold
Månedlig vedlikehold, sikkerhet og ytelsesoptimalisering.

**Standard Infrastruktur**:
- Daglig backup
- SSL-sertifikat (HTTPS)
- Grunnleggende sikkerhet
- Opptidsovervåking
- Ytelsesovervåking
- Hosting på Vercel

**Avansert Infrastruktur** (Enterprise):
- Timebasert backup
- Avansert DDoS-beskyttelse
- Compliance (GDPR)
- Egendefinert domene
- CDN optimalisering
- Prioritert kundesupport

**Lokasjon**: `src/app/(frontend)/services/maintenance/page.tsx`

---

#### 3. Tilleggstjenester
Ekstra funksjoner som kan legges til.

**Tilgjengelige tillegg**:
- Bookingsystem
- E-handel / webshop
- Integrasjoner (CRM, betalingssystemer)
- Nyhetsbrev
- Medlemsportaler
- Flerspråkstøtte

**Lokasjon**: `src/app/(frontend)/services/add-ons/page.tsx`

---

#### 4. Bli Reseller
Partnerprogram for byråer og konsulenter.

**Lokasjon**: `src/app/(frontend)/services/reseller/page.tsx`

---

### Prisplaner

#### Standard Plan
**Pris**:
- Første 3 måneder: **150kr/måned**
- Etter 3 måneder: **899kr/måned** (eller 899+ avhengig av behov)

**Inkludert**:
- ✅ Nettside-oppsett på 1 uke
- ✅ Hosting, sikkerhet, drift
- ✅ 1 time support/måned
- ✅ Én gratis funksjon ved oppsett (infoside, booking, nyhetsbrev, etc.)
- ✅ CMS-tilgang for selv-redigering
- ✅ Ingen binding - 1 måned oppsigelse

**Kilde**: `src/app/(frontend)/home/_components/Pricing/index.tsx:18-41`

---

#### Enterprise Plan
**Pris**: **3999kr+/måned** (tilpasset pris)

**Funksjoner**:
- ✅ Ubegrensede sider/innhold
- ✅ Tilpassede integrasjoner (CRM, betaling, booking)
- ✅ Prioritert support (samme dag respons)
- ✅ Dedikert kontaktperson
- ✅ Flere CMS-brukere med rollehåndtering
- ✅ Avansert design-tilpasning
- ✅ Rapporter og besøksstatistikk
- ✅ Flerspråkstøtte
- ✅ Tilpassede funksjoner (webshop, medlemsportal, etc.)

**Kilde**: `src/app/(frontend)/home/_components/Pricing/index.tsx:42-64`

---

## 🛠️ Teknisk Arkitektur

### Technology Stack

#### Frontend
```json
{
  "Next.js": "15.4.4",        // React framework med App Router
  "React": "19.1.0",           // UI library
  "TypeScript": "5.7.3",       // Type safety
  "TailwindCSS": "3.4.3",      // Styling
  "Framer Motion": "12.23.24", // Animations
  "React Hook Form": "7.45.4", // Form management
  "Embla Carousel": "latest",  // Carousel component
  "Lucide React": "latest"     // Icon library
}
```

#### Backend/CMS
```json
{
  "Payload CMS": "3.59.1",
  "Plugins": {
    "@payloadcms/plugin-form-builder": "Form building",
    "@payloadcms/plugin-nested-docs": "Nested documentation",
    "@payloadcms/plugin-redirects": "URL redirects",
    "@payloadcms/plugin-search": "Search functionality",
    "@payloadcms/plugin-seo": "SEO optimization",
    "@payloadcms/richtext-lexical": "Rich text editor"
  }
}
```

#### Database & Hosting
```json
{
  "Database": "Vercel Postgres (PostgreSQL)",
  "Storage": "Vercel Blob Storage",
  "Hosting": "Vercel",
  "Email": "Resend v6.2.0"
}
```

#### Ekstra Verktøy
- **Sharp 0.34.2** - Bildebehandling
- **React Calendly** - Kalenderintegrasjon
- **Playwright** - E2E testing
- **Vitest** - Enhetstesting

**Kilde**: `package.json`

---

## 📁 Prosjektstruktur

```
lomis-home/
│
├── src/
│   ├── app/
│   │   ├── (frontend)/              # Offentlig nettside
│   │   │   ├── home/                # Hjemmeside
│   │   │   ├── services/            # Tjenestesider
│   │   │   │   ├── page.tsx         # Tjenesteoversikt
│   │   │   │   ├── webdesign/       # Nettdesign-tjeneste
│   │   │   │   ├── maintenance/     # Drift-tjeneste
│   │   │   │   ├── add-ons/         # Tilleggstjenester
│   │   │   │   └── reseller/        # Reseller-program
│   │   │   ├── help/                # Hjelpesenter
│   │   │   │   ├── faq/             # FAQ-side
│   │   │   │   ├── support/         # Support-side
│   │   │   │   └── documentation/   # Dokumentasjon (kommer snart)
│   │   │   ├── contact/             # Kontaktside
│   │   │   ├── posts/               # Blogginnlegg
│   │   │   ├── search/              # Søkefunksjonalitet
│   │   │   ├── [slug]/              # Dynamiske sider
│   │   │   └── layout.tsx           # Frontend layout
│   │   │
│   │   └── (payload)/               # Admin-panel
│   │       ├── admin/               # Payload admin dashboard
│   │       ├── api/                 # API-ruter
│   │       └── layout.tsx           # Admin layout
│   │
│   ├── collections/                 # Payload CMS samlinger
│   │   ├── Pages/                   # Side-samling config
│   │   ├── Posts/                   # Blogginnlegg-samling
│   │   ├── Media/                   # Media/uploads-samling
│   │   ├── Categories/              # Innleggskategorier
│   │   └── Users/                   # Brukerautentisering
│   │
│   ├── blocks/                      # Innholdsblokker
│   │   ├── Form/                    # Form builder-blokker
│   │   ├── Content/                 # Rikt innhold-blokker
│   │   ├── MediaBlock/              # Mediavisning
│   │   ├── CallToAction/            # CTA-blokker
│   │   ├── Archive/                 # Arkiv/liste-blokker
│   │   ├── Banner/                  # Banner-blokker
│   │   ├── Code/                    # Kodevisning
│   │   └── RelatedPosts/            # Relaterte innlegg
│   │
│   ├── components/                  # React-komponenter
│   │   ├── ui/                      # shadcn/ui komponenter
│   │   ├── Media/                   # Media-rendering
│   │   ├── Link/                    # Link-komponent
│   │   ├── Card/                    # Kort-komponent
│   │   └── ...
│   │
│   ├── heros/                       # Hero-seksjonskomponenter
│   │   ├── HighImpact/
│   │   ├── MediumImpact/
│   │   ├── LowImpact/
│   │   └── PostHero/
│   │
│   ├── payload.config.ts            # Hovedkonfigurasjon for Payload CMS
│   ├── utilities/                   # Hjelpefunksjoner
│   ├── hooks/                       # Egendefinerte React hooks
│   └── migrations/                  # Database-migrasjoner
│
├── next.config.js                   # Next.js-konfigurasjon
├── package.json                     # Avhengigheter
├── README.md                        # Dokumentasjon
└── CLAUDE.md                        # Prosjektinstruksjoner
```

---

## 🌐 Statiske Sider

### Hovedsider (`src/app/(frontend)/`)

#### 1. **Hjemmeside** (`/home`)

**Seksjoner**:

1. **Hero Section**
   - Tagline: "Vi får bedriften din på nett"
   - Animert CPU-arkitektur grafikk
   - Call-to-action knapper
   - **Kilde**: `src/app/(frontend)/home/_components/Hero/index.tsx`

2. **Feature1 Component**
   - "En nettside som jobber for deg"
   - Showcase av funksjoner
   - **Kilde**: `src/app/(frontend)/home/_components/Feature1/index.tsx`

3. **Testimonials Section**
   - Kundetilbakemeldinger
   - **Kilde**: `src/app/(frontend)/home/_components/Testimonials/index.tsx`

4. **Projects Showcase**
   - Portfolio-karusell
   - Eksempler: restaurant, kontaktskjema, portfolio
   - **Kilde**: `src/app/(frontend)/home/_components/Projects/index.tsx`

5. **About Section**
   - Marcus Ruud introduksjon
   - 10+ prosjekter levert
   - 3 års erfaring
   - **Kilde**: `src/app/(frontend)/home/_components/About/index.tsx`

6. **FAQ Section**
   - 10 FAQ-elementer
   - Pris- og funksjonsspørsmål
   - **Kilde**: `src/app/(frontend)/home/_components/FAQ/index.tsx`

7. **Pricing Section**
   - Standard og Enterprise planer
   - Sammenligning
   - **Kilde**: `src/app/(frontend)/home/_components/Pricing/index.tsx`

---

#### 2. **Tjenester** (`/services`)
Tjenesteoversikt og navigasjon.
**Kilde**: `src/app/(frontend)/services/page.tsx`

---

#### 3. **Nettdesign** (`/services/webdesign`)
**Funksjoner**: Moderne Design, Responsivt, Raskt, SEO-optimalisert, Moderne Teknologi, Enkelt å administrere.
**Kilde**: `src/app/(frontend)/services/webdesign/page.tsx`

---

#### 4. **Drift og Vedlikehold** (`/services/maintenance`)
6 funksjoner + Standard/Avansert infrastruktur-nivåer.
**Kilde**: `src/app/(frontend)/services/maintenance/page.tsx`

---

#### 5. **Tilleggstjenester** (`/services/add-ons`)
Ekstra tjenestetilbud.
**Kilde**: `src/app/(frontend)/services/add-ons/page.tsx`

---

#### 6. **Reseller-program** (`/services/reseller`)
Provisjonsbasert partnerskapsmodell (20-30% første år).
**Kilde**: `src/app/(frontend)/services/reseller/page.tsx`

---

#### 7. **Hjelpesenter** (`/help`)
FAQ, Support, Dokumentasjon.
**Kilde**: `src/app/(frontend)/help/page.tsx`

- **FAQ**: `src/app/(frontend)/help/faq/page.tsx`
- **Support**: `src/app/(frontend)/help/support/page.tsx`
- **Dokumentasjon**: `src/app/(frontend)/help/documentation/page.tsx` (kommer snart)

---

#### 8. **Kontakt** (`/contact`)
Kontaktskjema, Calendly-integrasjon, kontaktinfo.
**Kilde**: `src/app/(frontend)/contact/page.tsx`

---

#### 9. **Blogg** (`/posts`)
Blogg/nyheter-seksjon med paginering.
**Kilde**: `src/app/(frontend)/posts/page.tsx`

---

#### 10. **Søk** (`/search`)
Nettstedsomfattende søkefunksjonalitet.
**Kilde**: `src/app/(frontend)/search/page.tsx`

---

### Statiske Juridiske Sider
- `/privacy` - Personvernerklæring
- `/terms` - Vilkår og betingelser
- `/cookies` - Cookie-policy

---

### Admin-sider
- `/admin` - Payload CMS admin-panel

---

## 🗄️ Data Modeller

**Konfigurasjon**: `src/payload.config.ts`

### Samlinger (Collections)

#### 1. **Pages** (`src/collections/Pages/index.ts`)
```typescript
{
  title: string (required),
  hero: HeroConfig,
  layout: LayoutBlock[], // CallToAction, Content, MediaBlock, Archive, FormBlock
  meta: {
    title: string,
    description: string,
    image: Media
  },
  _status: 'draft' | 'published',
  versions: boolean
}
```

**Funksjonalitet**:
- Layout-builder støtte
- SEO-metadata
- Draft/Published status
- Versjonering

---

#### 2. **Posts** (`src/collections/Posts/index.ts`)
```typescript
{
  title: string (required),
  heroImage: Media,
  content: RichText (Lexical),
  blocks: Block[], // Banner, Code, MediaBlock
  categories: Category[],
  authors: User[],
  meta: SEO,
  _status: 'draft' | 'published',
  versions: boolean
}
```

**Funksjonalitet**:
- Rikt tekstinnhold (Lexical editor)
- Blokkstøtte
- Kategorier og forfattere
- SEO-metadata
- Versjonering med utkast

---

#### 3. **Media** (`src/collections/Media.ts`)
```typescript
{
  filename: string,
  alt: string,
  focalPoint: { x: number, y: number },
  sizes: {
    thumbnail: ImageSize,
    card: ImageSize,
    tablet: ImageSize,
    // ... flere størrelser
  }
}
```

**Funksjonalitet**:
- Bildeopplastinger
- Fillagring (Vercel Blob)
- Fokalpunkthåndtering
- Forhåndskonfigurerte bildestørrelser
- Manuell størrelsesendring

---

#### 4. **Categories** (`src/collections/Categories.ts`)
```typescript
{
  name: string,
  parent: Category (optional)
}
```

**Funksjonalitet**:
- Nestet kategoristruktur (f.eks., "Nyheter > Teknologi")
- Bruker Payload Nested Docs Plugin

---

#### 5. **Users** (`src/collections/Users/index.ts`)
```typescript
{
  email: string,
  password: string,
  roles: string[],
  name: string
}
```

**Funksjonalitet**:
- Autentisering aktivert
- Admin-paneltilgang
- Kan opprette/redigere upublisert innhold

---

### Globaler (Globals)

#### 1. **Header**
Navigasjonslenker og headerdata.

#### 2. **Footer**
Footerlenker og footerdata.

---

### Layout Building Blocks

Tilgjengelige blokker for sideoppsett:

1. **Hero** - Stor header-seksjon
2. **Content** - Riktekst-innhold
3. **Media** - Bilder/videoer
4. **Call to Action (CTA)** - Handlingsknapper
5. **Archive** - Liste/rutenettvisning
6. **Form Builder** - Egendefinerte skjemaer
7. **Code** - Kodevisning
8. **Banner** - Informasjonsbannere
9. **Related Posts** - Relaterte innlegg

**Kilde**: `src/blocks/`

---

## ⚙️ Funksjoner

### 1. Draft Preview & Live Preview
**Beskrivelse**: Forhåndsvis sider og innlegg før publisering.

**Funksjonalitet**:
- Utkastversjoner av Pages og Posts
- Forhåndsvisning før publisering
- Live forhåndsvisning under redigering med SSR

**Kilde**: `src/utilities/generatePreviewPath.ts`

---

### 2. SEO-optimalisering
**Beskrivelse**: Innebygd SEO-plugin for fullstendig SEO-kontroll.

**Funksjonalitet**:
- Meta tittel, beskrivelse, bildefelter
- Strukturert data
- Automatisk sitemap-generering

**Kilde**:
- `@payloadcms/plugin-seo`
- `src/app/(frontend)/(sitemaps)/`

---

### 3. Form Builder
**Beskrivelse**: Kraftig formbygger for egendefinerte skjemaer.

**Felttyper**:
- Tekst, E-post, Nummer
- Velg, Avkrysningsboks, Tekstområde
- Land, Stat

**Funksjonalitet**:
- Egendefinert validering
- E-postvarsler (bruker Resend-tjenesten)
- Kontaktskjema og supportskjema-integrasjon

**Kilde**:
- `@payloadcms/plugin-form-builder`
- `src/blocks/Form/`

---

### 4. Søkefunksjonalitet
**Beskrivelse**: Nettstedsomfattende søk.

**Funksjonalitet**:
- Full-site søk
- Hjelpesenter-søk
- Payload Search Plugin-integrasjon

**Kilde**:
- `src/app/(frontend)/api/search/route.ts`
- `src/lib/search-data/help-search.ts`

---

### 5. E-postintegrasjon
**Beskrivelse**: Transaksjonelle e-poster via Resend-tjenesten.

**Funksjonalitet**:
- Kontaktskjema-e-poster
- Supportskjema-e-poster
- Nyhetsbrevfunksjoner

**Kilde**:
- `resend` package v6.2.0
- `src/app/(frontend)/api/form-submission/route.ts`

---

### 6. Planlegging & Jobber
**Beskrivelse**: Planlagt publisering/avpublisering.

**Funksjonalitet**:
- Planlagt publiser/avpubliser
- Cron-jobber for automatiserte oppgaver
- Vercel cron-støtte

**Kilde**: Payload Jobs Queue

---

### 7. Autentisering & Tilgangskontroll
**Beskrivelse**: Rollebasert tilgangskontroll.

**Funksjonalitet**:
- Brukerautentisering
- Rollebasert tilgangskontroll
- Offentlig innhold vs. utkast-innhold synlighet
- Autentisert vs. publisert visning

**Kilde**: `src/access/`

---

### 8. On-demand Revalidation
**Beskrivelse**: Automatisk cache-revalidering når innhold endres.

**Funksjonalitet**:
- NextJS ISR (Incremental Static Regeneration)
- Hooks på samlingsendringer
- Automatisk oppdatering av frontend

**Kilde**: Payload hooks + Next.js revalidatePath

---

### 9. Redirects Plugin
**Beskrivelse**: URL-omdirigeringshåndtering.

**Funksjonalitet**:
- URL-omdirigeringshåndtering
- Riktige HTTP-statuskoder
- SEO-vennlige migrasjoner

**Kilde**: `@payloadcms/plugin-redirects`

---

## 🤝 Reseller Program

### Provisjonsstruktur

| Nivå | Salg/Kvartal | Provisjon | Fordeler |
|------|--------------|-----------|----------|
| **Nivå 1** | 0-5 salg | **20%** | Grunnleggende støtte, standard materialer, månedlig utbetaling |
| **Nivå 2** | 6-15 salg | **25%** | Prioritert støtte, premium materialer, co-marketing |
| **Nivå 3** | 16+ salg | **30%** | Dedikert kontakt, eksklusive materialer, utbetaling annenhver uke, co-marketing, tidlig tilgang |

**Kilde**: `src/app/(frontend)/services/reseller/page.tsx:93-119`

---

### Målgruppe
- Konsulenter og byråer
- Markedsførere
- Salgseksperter

---

### Provisjonsperiode
Provisjon betales kun for **første året kunden er aktiv**.

---

### Fordeler
- **Passiv inntekt**: Tjen provisjon uten å måtte levere tjenesten selv
- **Ingen oppstartskostnad**: Gratis å bli partner
- **Markedsføringsmateriell**: Tilgang til materialer for å selge tjenesten
- **Direkterelasjon**: Direkte kontakt med Marcus for spørsmål

---

## 👨‍💻 Om Grunnleggeren

### Marcus Ruud

**Tittel**: Fullstack Developer | Grunnlegger
**Erfaring**: 3+ år
**Prosjekter levert**: 10+

**Filosofi**:
> "Jeg vet at det siste du vil bruke tid på er å fikse en nettside"

**Sitat**:
> "For å gjøre det enkelt å få en moderne, profesjonell side som bare funker"

**Sosiale medier**:
- LinkedIn
- Facebook
- Instagram
- YouTube

**Kilde**: `src/app/(frontend)/home/_components/About/index.tsx:159, 168`

---

## ❓ FAQ og Nøkkelmeldinger

### Viktigste Differensiatorer

#### 1. **Abonnement vs. Tradisjonelt**
- **Lomis**: 899kr/måned abonnement
- **Tradisjonelle byråer**: 15-30k oppstartskostnad

#### 2. **Teknologi**
- **Lomis**: Moderne Next.js + Payload CMS
- **Andre**: WordPress/Elementor

#### 3. **Direkte Tilgang**
- **Lomis**: Snakk med utvikleren direkte
- **Andre**: Via salgsrepresentant/mellomledd

#### 4. **Ingen Binding**
- **Lomis**: 1 måned oppsigelse
- **Andre**: Ofte binding på 6-12 måneder

#### 5. **Alt-inkludert**
- **Lomis**: Hosting, sikkerhet, støtte, drift i én pris
- **Andre**: Ekstra kostnader for hosting/vedlikehold

#### 6. **Konkurranselandskap**
- Lomis er annerledes enn byråer som "Nettsmed"
- Fokus på SaaS-modell vs. prosjektbasert

**Kilde**: `src/app/(frontend)/home/_components/FAQ/index.tsx:20-76`

---

### Vanlige FAQ-spørsmål

1. **Hva er inkludert i abonnementet?**
   Nettside, hosting, sikkerhet, drift, 1 time support/mnd, CMS-tilgang.

2. **Kan jeg si opp når som helst?**
   Ja, 1 måned oppsigelse.

3. **Hvor lang tid tar det å få nettside?**
   1 uke fra oppstart.

4. **Kan jeg redigere nettsiden selv?**
   Ja, du får tilgang til CMS for selv-redigering.

5. **Hva koster det å starte?**
   Første 3 måneder: 150kr/mnd. Deretter 899kr/mnd.

6. **Hva er forskjellen på Standard og Enterprise?**
   Enterprise har ubegrensede sider, prioritert support, og tilpassede integrasjoner.

7. **Kan jeg legge til funksjoner senere?**
   Ja, du kan legge til tilleggstjenester når som helst.

8. **Hvem eier nettsiden?**
   Du eier alt innhold. Lomis eier kodebasen.

9. **Hva skjer hvis jeg sier opp?**
   Du får eksportert innholdet ditt. Nettsiden tas ned etter 1 måned.

10. **Får jeg support?**
    Ja, 1 time/mnd på Standard. Ubegrenset på Enterprise.

---

## 🚀 Deployment

### Plattform
**Vercel** (Next.js native)

### Database
**Vercel Postgres** (PostgreSQL)

### Storage
**Vercel Blob**

### E-post
**Resend**

---

### Scripts

```bash
# Utvikling (lokal server)
bun run dev

# Bygg (produksjon)
bun run ci     # Kjører migrasjoner, deretter bygger

# Start produksjonsserver
bun run start

# Generer Payload types
bun run generate:types

# Migrasjoner
bun run payload migrate        # Kjør migrasjoner
bun run payload migrate:create # Opprett ny migrasjon
bun run payload migrate:fresh  # Nullstill database og kjør alle migrasjoner
```

---

### Miljøvariabler

**Påkrevd**:
```bash
POSTGRES_URL=             # Vercel Postgres connection string
BLOB_READ_WRITE_TOKEN=    # Vercel Blob token
PAYLOAD_SECRET=           # Payload signing secret (lang, sterk)
CRON_SECRET=              # Cron job secret (lang, sterk)
PREVIEW_SECRET=           # Draft preview secret (lang, sterk)
RESEND_API_KEY=           # Resend email API key
```

**Valgfri**:
```bash
NEXT_PUBLIC_SERVER_URL=   # Server URL (standard: http://localhost:3000)
```

---

### Vercel Deployment

1. Klikk "Deploy" knappen på Vercel
2. Koble til GitHub-repo
3. Legg til miljøvariabler
4. Koble til Neon Database
5. Koble til Vercel Blob Storage
6. Deploy

**Etter deployment**:
- Besøk `/admin` for å opprette admin-bruker
- Klikk "Seed the database" for å legge til eksempelinnhold

---

## 📊 Analytics & Monitoring

### Funksjoner
- **Månedlige rapporter** - Inkludert i vedlikeholdspakken
- **Besøksstatistikk** - Enterprise plan-funksjon
- **Ytelsesovervåking** - Kontinuerlig optimalisering
- **Oppetidsgaranti** - 99,9% tilgjengelighet

---

## 🎯 Besøksreise & Konverteringsflyt

### Typisk brukerreise:

1. **Landing** → Hjemmeside med "Vi får bedriften din på nett" verdiforslag
2. **Lær funksjoner** → Feature showcase-seksjon viser integrasjonsmuligheter
3. **Utforsk tjenester** → Tjenesteside lenker til Nettdesign, Drift, Tilleggstjenester
4. **Se prosjekter** → Portfolio-karusell viser tidligere arbeid
5. **Forstå Om** → Om Marcus-seksjon bygger tillit
6. **Se gjennom priser** → Prissammenligning, FAQ besvart
7. **Ta handling** → Kontaktskjema med Calendly-planlegging
8. **Support** → Hjelpesenter med FAQ, supportskjema, dokumentasjon

---

## 📝 Oppsummering

**Lomis** er en moderne, teknologi-fokusert nettsidebyrå bygget som en SaaS-plattform som:

✅ Leverer profesjonelle nettsider på **1 uke**
✅ Tilbyr rimelige **månedlige abonnementer** (fra 150kr/mnd)
✅ Bruker **banebrytende teknologi** (Next.js + Payload CMS + Vercel)
✅ Gir **full-stack tjeneste** (design, utvikling, hosting, sikkerhet, support)
✅ Retter seg mot **små til mellomstore bedrifter** i Norge
✅ Tilbyr **reseller-program** for partnere
✅ Grunnlagt av **Marcus Ruud** med 3+ års erfaring og 10+ prosjekter levert

**Posisjonering**: Lomis kombinerer bekvemmeligheten av SaaS-prising med kvaliteten av tilpasset utvikling, og posisjonerer seg som et alternativ til tradisjonelle nettbyråer.

---

## 📚 Viktige Filreferanser

### Konfigurasjon
- **Payload Config**: `src/payload.config.ts`
- **Next.js Config**: `next.config.js`
- **Package.json**: `package.json`
- **TypeScript Config**: `tsconfig.json`
- **Tailwind Config**: `tailwind.config.ts`

### Hovedsider
- **Hjemmeside**: `src/app/(frontend)/home/page.tsx`
- **Tjenester**: `src/app/(frontend)/services/page.tsx`
- **Kontakt**: `src/app/(frontend)/contact/page.tsx`
- **Hjelp**: `src/app/(frontend)/help/page.tsx`

### Komponenter
- **Hero**: `src/app/(frontend)/home/_components/Hero/index.tsx`
- **Pricing**: `src/app/(frontend)/home/_components/Pricing/index.tsx`
- **FAQ**: `src/app/(frontend)/home/_components/FAQ/index.tsx`
- **About**: `src/app/(frontend)/home/_components/About/index.tsx`

### Samlinger
- **Pages**: `src/collections/Pages/index.ts`
- **Posts**: `src/collections/Posts/index.ts`
- **Media**: `src/collections/Media.ts`
- **Users**: `src/collections/Users/index.ts`

### API
- **Search**: `src/app/(frontend)/api/search/route.ts`
- **Form Submission**: `src/app/(frontend)/api/form-submission/route.ts`
- **Revalidate**: `src/app/(frontend)/api/revalidate/route.ts`

---

## 🔗 Nyttige Lenker

- **Hjemmeside**: [lomis.no](https://lomis.no) (antatt)
- **Admin Panel**: `/admin`
- **Payload CMS Docs**: [payloadcms.com/docs](https://payloadcms.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)

---

**Dokumentasjon generert**: 2025-10-18
**Versjon**: 1.0
**Forfatter**: Claude (AI-assistent)
**Basert på**: Kodebase-analyse av lomis-home prosjektet
