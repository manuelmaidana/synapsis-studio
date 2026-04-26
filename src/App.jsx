import { Navbar }       from '@/components/Navbar'
import { Hero }         from '@/sections/Hero'
import { Philosophy }   from '@/sections/Philosophy'
import { Services }     from '@/sections/Services'
import { Portfolio }    from '@/sections/Portfolio'
import { Process }      from '@/sections/Process'
import { Pricing }      from '@/sections/Pricing'
import { Testimonials } from '@/sections/Testimonials'
import { Contact }      from '@/sections/Contact'
import { Footer }       from '@/sections/Footer'
import { SITE }         from '@/constants/site'

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type':    'InteriorDesigner',
  name:       'Synapsis Studio',
  description: SITE.description,
  url:        SITE.url,
  email:      SITE.email,
  telephone:  SITE.phone,
  address: {
    '@type':           'PostalAddress',
    addressLocality:   'Buenos Aires',
    addressRegion:     'CABA',
    addressCountry:    'AR',
  },
  sameAs: [SITE.instagram, SITE.linkedin],
}

export default function App() {
  return (
    <>
      {/* ── React 19 native document metadata ── */}
      <title>{SITE.name} — {SITE.tagline}</title>
      <meta name="description"        content={SITE.description} />
      <link rel="canonical"           href={SITE.url} />

      {/* Open Graph */}
      <meta property="og:type"        content="website" />
      <meta property="og:url"         content={SITE.url} />
      <meta property="og:title"       content={`${SITE.name} — ${SITE.tagline}`} />
      <meta property="og:description" content={SITE.description} />
      <meta property="og:image"       content={SITE.ogImage} />
      <meta property="og:locale"      content="es_AR" />

      {/* Twitter Card */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={`${SITE.name} — ${SITE.tagline}`} />
      <meta name="twitter:description" content={SITE.description} />
      <meta name="twitter:image"       content={SITE.ogImage} />

      {/* Schema.org structured data */}
      <script type="application/ld+json">{JSON.stringify(SCHEMA)}</script>

      {/* ── Layout ── */}
      <Navbar />

      <main id="main-content">
        <Hero />
        <Philosophy />
        <Services />
        <Portfolio />
        <Process />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
