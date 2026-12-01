import type { Plugin } from 'vite'
import { contactDetails as contact } from '../src/data/contact.ts'
import { services } from '../src/data/services.ts'
import { servicePages, type ServicePage } from '../src/data/service-pages.ts'

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!)
const json = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

function renderPage(page: ServicePage) {
  const service = services.find((item) => item.id === page.serviceId)
  if (!service?.pagePath || !service.gigUrl) throw new Error(`Missing service page or Fiverr URL: ${page.serviceId}`)
  const canonical = contact.siteUrl + service.pagePath
  const whatsappUrl = new URL(contact.whatsappUrl)
  whatsappUrl.searchParams.set('text', `Hello Haritha, I'd like to discuss ${page.label.toLowerCase()}.`)
  const whatsapp = whatsappUrl.href
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': `${contact.siteUrl}/#person`, name: 'GM Haritha Himal', url: `${contact.siteUrl}/`, telephone: contact.phoneInternational, sameAs: [contact.fiverrUrl] },
      { '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: page.title, description: page.description, inLanguage: 'en', mainEntity: { '@id': `${canonical}#service` }, breadcrumb: { '@id': `${canonical}#breadcrumb` } },
      { '@type': 'Service', '@id': `${canonical}#service`, name: page.label, serviceType: page.label, description: page.description, url: canonical, provider: { '@id': `${contact.siteUrl}/#person` }, areaServed: { '@type': 'Place', name: 'Worldwide' }, offers: { '@type': 'Offer', url: service.gigUrl, seller: { '@id': `${contact.siteUrl}/#person` } } },
      { '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Portfolio', item: `${contact.siteUrl}/` }, { '@type': 'ListItem', position: 2, name: page.label, item: canonical }] },
    ],
  }
  const ctas = `<div class="actions"><a class="button primary" href="${escapeHtml(service.gigUrl)}" target="_blank" rel="noopener noreferrer">View ${escapeHtml(page.label)} on Fiverr</a><a class="button" href="${escapeHtml(whatsapp)}" target="_blank" rel="noopener noreferrer">Discuss on WhatsApp</a></div>`
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.description)}">
  <meta name="author" content="GM Haritha Himal">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#080c08">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Haritha Himal Portfolio">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${contact.siteUrl}/showreel/city-vfx.webp">
  <meta property="og:image:alt" content="City VFX sequence from Haritha Himal's creative portfolio">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.description)}">
  <meta name="twitter:image" content="${contact.siteUrl}/showreel/city-vfx.webp">
  <link rel="stylesheet" href="/service-pages.css">
  <script type="application/ld+json">${json(schema)}</script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header wrap"><a class="brand" href="/">Haritha Himal<span>CREATIVE PORTFOLIO</span></a><nav aria-label="Main"><a href="/#work">Selected work</a><a href="/#services">All services</a><a href="/#contact">Contact</a></nav></header>
  <main id="main">
    <section class="hero wrap">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Portfolio</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(page.label)}</span></nav>
      <p class="eyebrow">${escapeHtml(page.label)} · Sri Lanka & worldwide</p>
      <h1>${escapeHtml(page.heading)}</h1>
      <p class="intro">${escapeHtml(page.intro)}</p>
      ${ctas}
      <p class="contact-note">WhatsApp: <a href="${escapeHtml(whatsapp)}" target="_blank" rel="noopener noreferrer">${contact.phoneDisplay}</a> · <a href="mailto:${contact.email}">${contact.email}</a></p>
    </section>
    <section class="light"><div class="wrap section"><p class="eyebrow">The service</p><h2>What we can create together</h2><p class="section-intro">${escapeHtml(page.audience)}</p><div class="grid three">${page.deliverables.map((item) => `<article class="card"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></article>`).join('')}</div><p class="scope-note">The final scope, price, delivery date and revisions are agreed before work starts. See the Fiverr gig for current packages.</p></div></section>
    <section class="wrap section"><p class="eyebrow">Selected work</p><h2>Explore the work behind the service</h2><div class="grid two">${page.work.map((item) => `<article class="work-card">${item.image ? `<img src="${item.image}" alt="${escapeHtml(item.title)} video preview" loading="lazy" width="960" height="540">` : ''}<div><h3><a href="${escapeHtml(item.href)}"${item.href.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(item.title)}</a></h3><p>${escapeHtml(item.body)}</p></div></article>`).join('')}</div></section>
    <section class="light"><div class="wrap section grid two"><div><p class="eyebrow">Getting started</p><h2>What to include in your brief</h2><ul class="brief">${page.brief.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div><div><h2>A clear process</h2><ol class="process">${page.process.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ol></div></div></section>
    <section class="wrap section"><p class="eyebrow">Before we begin</p><h2>Common questions</h2><div class="faq">${page.faqs.map((item) => `<details><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`).join('')}</div></section>
    <section class="contact-panel"><div class="wrap section"><p class="eyebrow">Tell me about your project</p><h2>Have a brief in mind?</h2><p>Send your references and requirements, or browse the service packages on Fiverr.</p>${ctas}<p class="contact-note">Based in Malabe, Colombo, Sri Lanka. Working with clients worldwide.</p></div></section>
    <nav class="wrap related" aria-label="Other services"><p>Explore my other services</p>${servicePages.filter((item) => item.serviceId !== page.serviceId).map((item) => `<a href="${services.find((s) => s.id === item.serviceId)!.pagePath}">${escapeHtml(item.label)}</a>`).join('')}</nav>
  </main>
  <footer class="wrap footer"><a href="/">Haritha Himal · Portfolio</a><a href="${escapeHtml(contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp ${contact.phoneDisplay}</a></footer>
</body>
</html>`
}

/** Serve the same HTML in development and emit real documents for static hosting. */
export function servicePagesPlugin(): Plugin {
  return {
    name: 'portfolio-service-pages',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = new URL(req.url ?? '/', 'http://localhost').pathname
        const page = servicePages.find((item) => services.find((s) => s.id === item.serviceId)?.pagePath === pathname.replace(/\/?$/, '/'))
        if (!page) return next()
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(renderPage(page))
      })
    },
    generateBundle() {
      for (const page of servicePages) {
        const path = services.find((item) => item.id === page.serviceId)!.pagePath!
        this.emitFile({ type: 'asset', fileName: `${path.slice(1)}index.html`, source: renderPage(page) })
      }
    },
  }
}
