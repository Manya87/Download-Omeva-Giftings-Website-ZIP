import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  Gift,
  Mail,
  Menu,
  Package,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import './style.css';
import './portal.css';
import './brand.css';

const categories = [
  {
    name: 'Corporate stationery',
    icon: '✦',
    desc: 'Diaries, notebooks, writing instruments, calendars and conference folders.',
    tone: 'executive',
    image: '/brochure-preview/page-3.jpg',
  },
  {
    name: 'Gifting & accessories',
    icon: '◈',
    desc: 'Executive hampers, welcome kits, drinkware, technology and branded merchandise.',
    tone: 'welcome',
    image: '/brochure-preview/page-4.jpg',
  },
  {
    name: 'Awards & recognition',
    icon: '❋',
    desc: 'Crystal, acrylic, metal and wooden awards, trophies and medals.',
    tone: 'festive',
    image: '/brochure-preview/page-5.jpg',
  },
  {
    name: 'Institutional supplies',
    icon: '◇',
    desc: 'Custom uniforms, school bags, footwear and student essentials.',
    tone: 'branded',
    image: '/brochure-preview/page-6.jpg',
  },
  {
    name: 'Sports & event solutions',
    icon: '✧',
    desc: 'Teamwear, corporate apparel, sports awards and event merchandise.',
    tone: 'executive',
    image: '/brochure-preview/page-7.jpg',
  },
];

const steps = [
  'Enquiry received',
  'Quotation shared',
  'Sample in preparation',
  'Sample ready for approval',
  'Advance payment pending',
  'Payment confirmed',
  'In production',
  'Dispatched',
  'Delivered',
];

const vendorSteps = [
  'Work order received',
  'Requirement review',
  'Sample development',
  'Sample ready',
  'Production planning',
  'Production release',
  'In production',
  'Dispatched',
  'Delivered',
];

const contacts = {
  emails: ['manyaomevagiftings@gmail.com', 'harshaomevagiftings@gmail.com'],
};

const initialOrders = [
  {
    id: 'OM-2401',
    company: 'Northstar Studio',
    contact: 'Aarav',
    email: 'aarav@example.com',
    category: 'Employee Welcome Kits',
    qty: 120,
    budget: 90000,
    details: 'Branded notebook and bottle',
    status: 2,
    created: 'Demo order',
  },
];

const storage = 'omeva-orders-v1';

function loadOrders() {
  try {
    const savedOrders = JSON.parse(localStorage.getItem(storage));
    return Array.isArray(savedOrders) ? savedOrders : initialOrders;
  } catch {
    return initialOrders;
  }
}

function App() {
  const [page, setPage] = useState('home');
  const [orders, setOrders] = useState(loadOrders);
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState('');
  const [trackingReference, setTrackingReference] = useState('');
  const [trackingEmail, setTrackingEmail] = useState('');
  const [matchedOrder, setMatchedOrder] = useState(null);

  function go(nextPage) {
    setPage(nextPage);
    setMenu(false);
    setNotice('');
    setMatchedOrder(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function saveOrders(nextOrders) {
    setOrders(nextOrders);
    localStorage.setItem(storage, JSON.stringify(nextOrders));
  }

  function submitEnquiry(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    if (
      !fields.company.trim() ||
      !fields.contact.trim() ||
      !fields.email.trim() ||
      !fields.details.trim() ||
      fields.privacyConsent !== 'on' ||
      Number(fields.qty) < 1
    ) {
      setNotice('Please complete all required fields.');
      return;
    }

    const id = `OM-${Date.now().toString().slice(-6)}`;
    saveOrders([
      {
        ...fields,
        qty: Number(fields.qty),
        budget: Number(fields.budget || 0),
        id,
        status: 0,
        created: new Date().toLocaleDateString(),
      },
      ...orders,
    ]);
    event.currentTarget.reset();
    setNotice(`Enquiry saved in this browser. Keep reference ${id} to track its status.`);
  }

  function findClientOrder(event) {
    event.preventDefault();
    const order = orders.find(
      (item) =>
        item.id.toLowerCase() === trackingReference.trim().toLowerCase() &&
        item.email.toLowerCase() === trackingEmail.trim().toLowerCase(),
    );
    setMatchedOrder(order || null);
    setNotice(order ? '' : 'No matching enquiry was found. Check the reference and email address.');
  }

  function updateOrder(id, status) {
    saveOrders(orders.map((order) => (order.id === id ? { ...order, status: Number(status) } : order)));
  }

  function clearDemoData() {
    if (!window.confirm('Clear every demo enquiry saved in this browser? This cannot be undone.')) return;
    localStorage.setItem(storage, JSON.stringify([]));
    setOrders([]);
    setMatchedOrder(null);
    setNotice('Demo enquiries have been cleared from this browser.');
  }

  const nav = [
    ['home', 'Home'],
    ['collections', 'Services'],
    ['about', 'About'],
    ['process', 'How it works'],
    ['brochure', 'Brochure'],
    ['contact', 'Contact'],
    ['client', 'Client portal'],
    ['vendor', 'Vendor portal'],
  ];

  return (
    <>
      <header className="header">
        <button className="brand" onClick={() => go('home')} aria-label="Omeva Giftings home">
          <img src="/omeva-logo.png" alt="" />
          <span>
            OMEVA
            <small>GIFTINGS</small>
          </span>
        </button>
        <nav className={menu ? 'nav open' : 'nav'}>
          {nav.map(([id, label]) => (
            <button className={page === id ? 'active' : ''} key={id} onClick={() => go(id)}>
              {label}
            </button>
          ))}
        </nav>
        <button className="quote top-quote" onClick={() => go('quote')}>
          Get a quote <ArrowRight size={16} />
        </button>
        <button className="hamburger" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      {page === 'home' ? (
        <>
          <section className="hero">
            <div className="hero-content">
              <span className="eyebrow">
                <span className="dot" /> THE ART OF CORPORATE & CUSTOMISED GIFTING
              </span>
              <h1>
                Thoughtful gifting.
                <br />
                <em>Meaningful branding.</em>
              </h1>
              <p>
                One partner for custom corporate gifts, institutional supplies, uniforms, awards
                and event merchandise—thoughtfully branded for the people who matter.
              </p>
              <div className="actions">
                <button className="quote" onClick={() => go('quote')}>
                  Plan a gifting project <ArrowRight size={18} />
                </button>
                <button className="text-button" onClick={() => go('brochure')}>
                  View our brochure <ArrowRight size={17} />
                </button>
              </div>
              <div className="hero-foot">
                <span><CheckCircle2 size={17} /> Custom sourcing & branding</span>
                <span><CheckCircle2 size={17} /> Samples & bulk coordination</span>
                <span><CheckCircle2 size={17} /> Nationwide delivery</span>
              </div>
            </div>
            <div className="hero-art" aria-label="Illustration of premium gift packaging">
              <div className="circle-back" />
              <div className="giftbox">
                <div className="box-lid" />
                <div className="ribbon-v" />
                <div className="ribbon-h" />
                <div className="bow left" />
                <div className="bow right" />
              </div>
              <div className="floating-card"><span>✦</span> Made to be remembered</div>
              <span className="sparkle s1">✧</span>
              <span className="sparkle s2">✦</span>
            </div>
          </section>
          <section className="stats">
            <div><strong>Thoughtful gifting</strong><span>Corporate gifts, hampers and welcome kits</span></div>
            <div><strong>Meaningful branding</strong><span>Personalisation across products and apparel</span></div>
            <div><strong>One partner</strong><span>Sourcing, samples, production and delivery</span></div>
          </section>
          <section className="section about-intro">
            <div>
              <span className="eyebrow">YOUR ONE-STOP CUSTOMISATION PARTNER</span>
              <h2>From the first sample to the <em>final delivery.</em></h2>
            </div>
            <div>
              <p>
                OMEVA GIFTINGS brings product sourcing, personalisation, corporate branding and
                production coordination together. We help teams create considered gifts and
                practical branded solutions for employees, clients, institutions and events.
              </p>
              <button className="link" onClick={() => go('about')}>
                Get to know Omeva <ArrowRight size={18} />
              </button>
            </div>
          </section>
          <section className="section" id="featured">
            <div className="section-head">
              <div>
                <span className="eyebrow">WHAT WE MAKE POSSIBLE</span>
                <h2>Solutions made for <em>your people.</em></h2>
              </div>
              <button className="link" onClick={() => go('collections')}>
                Explore all services <ArrowRight size={18} />
              </button>
            </div>
            <CategoryGrid go={go} />
          </section>
          <BrochureCallout go={go} />
          <section className="section associations">
            <span className="eyebrow">INSTITUTIONAL ASSOCIATIONS FEATURED IN OUR BROCHURE</span>
            <div className="association-list">
              <span>East Point Group of Institutions</span>
              <span>Sri Sathya Sai Loka Seva Gurukulam</span>
              <span>One World One Family Mission</span>
            </div>
          </section>
          <section className="banner">
            <span className="eyebrow">THOUGHTFUL GIFTING. MEANINGFUL BRANDING.</span>
            <h2>Tell us what you want to make<br /><em>meaningful.</em></h2>
            <p>
              Share your quantity, timeline and customisation needs. Our team will help shape a
              practical brief for your organisation.
            </p>
            <button className="quote light" onClick={() => go('quote')}>
              Start an enquiry <ArrowRight size={18} />
            </button>
          </section>
          <Process go={go} />
        </>
      ) : page === 'collections' ? (
        <section className="section page">
          <span className="eyebrow">PRODUCTS & SERVICES</span>
          <h1>One brief. Many ways to <em>make it yours.</em></h1>
          <p className="intro">
            Explore the product families in the OMEVA catalogue. Final options, branding methods,
            samples and pricing are confirmed against your quantity and brief.
          </p>
          <CategoryGrid go={go} />
        </section>
      ) : page === 'about' ? (
        <AboutPage go={go} />
      ) : page === 'process' ? (
        <Process go={go} full />
      ) : page === 'brochure' ? (
        <BrochurePage go={go} />
      ) : page === 'contact' ? (
        <ContactPage go={go} />
      ) : page === 'privacy' ? (
        <PrivacyPage go={go} clearDemoData={clearDemoData} notice={notice} />
      ) : page === 'quote' ? (
        <section className="section page form-page">
          <div>
            <span className="eyebrow">LET'S CREATE SOMETHING SPECIAL</span>
            <h1>Tell us about your <em>gifting needs.</em></h1>
            <p className="intro">
              Tell us what you need and we’ll shape a project brief. This website preview stores
              enquiry details only in this browser; it does not send them to OMEVA.
            </p>
            <div className="form-side">
              <Gift size={28} />
              <h3>What happens next?</h3>
              <p>
                The project flow is usually: brief, product shortlist, quotation, sample approval,
                production coordination and delivery planning.
              </p>
            </div>
          </div>
          <form className="form-card" onSubmit={submitEnquiry}>
            <label>Company name *<input name="company" required placeholder="Your organization" /></label>
            <label>Contact name *<input name="contact" required placeholder="Your full name" /></label>
            <label>Work email *<input name="email" type="email" required placeholder="name@company.com" /></label>
            <label>
              Gifting category
              <select name="category">{categories.map((category) => <option key={category.name}>{category.name}</option>)}</select>
            </label>
            <div className="row">
              <label>Quantity *<input name="qty" type="number" min="1" required placeholder="e.g. 100" /></label>
              <label>Total budget (₹)<input name="budget" type="number" min="0" placeholder="Optional" /></label>
            </div>
            <div className="row">
              <label>Required by<input name="requiredBy" type="date" /></label>
              <label>Delivery city<input name="deliveryCity" placeholder="City or PIN code" /></label>
            </div>
            <label>
              Project brief *
              <textarea name="details" required placeholder="Occasion, preferred items, branding, quantity split, delivery needs and anything else we should know..." />
            </label>
            <label className="consent">
              <input name="privacyConsent" type="checkbox" required />
              <span>
                I understand this preview stores my enquiry in this browser only. Read the{' '}
                <button className="inline-link" type="button" onClick={() => go('privacy')}>Privacy Notice</button>.
              </span>
            </label>
            <button className="quote full" type="submit">
              Save demo enquiry <ArrowRight size={18} />
            </button>
            {notice && <p className="notice" role="status">{notice}</p>}
          </form>
        </section>
      ) : page === 'client' ? (
        <section className="section page">
          <span className="eyebrow">CLIENT WORKSPACE · DEMO</span>
          <h1>Your gifting <em>journey.</em></h1>
          <p className="intro">
            Enter your enquiry reference and work email to view its progress. This view only shows
            the matching order and its status; it does not display vendor information.
          </p>
          <form className="tracking-form" onSubmit={findClientOrder}>
            <label>
              Enquiry reference
              <input
                value={trackingReference}
                onChange={(event) => setTrackingReference(event.target.value)}
                required
                placeholder="e.g. OM-2401"
              />
            </label>
            <label>
              Work email used for the enquiry
              <input
                value={trackingEmail}
                onChange={(event) => setTrackingEmail(event.target.value)}
                type="email"
                required
                placeholder="name@company.com"
              />
            </label>
            <button className="quote" type="submit">Track enquiry <ArrowRight size={16} /></button>
          </form>
          {notice && <p className="notice tracking-notice" role="status">{notice}</p>}
          {matchedOrder && <ClientOrder order={matchedOrder} />}
          <p className="privacy-note">
            Preview only: reference and email matching is not secure sign-in. Please use sample
            information, not real client data.
          </p>
        </section>
      ) : page === 'vendor' ? (
        <section className="section page">
          <span className="eyebrow">VENDOR WORKSPACE · DEMO</span>
          <h1>Production <em>overview.</em></h1>
          <p className="intro">
            Update the production workflow by order reference. Client names, contact details,
            budgets, payment information and private enquiry notes are not shown here.
          </p>
          <VendorOrders orders={orders} updateOrder={updateOrder} />
          <p className="privacy-note">
            Demo only: portal pages are not authenticated, and browser storage is not a secure
            boundary. Do not enter real customer information.
          </p>
        </section>
      ) : null}

      <footer>
        <div>
          <div className="footer-brand">✳ OMEVA <span>GIFTINGS</span></div>
          <p>Thoughtful Gifting. Meaningful Branding. Lasting Impressions.</p>
          {contacts.emails.map((email) => (
            <a key={email} href={`mailto:${email}`}><Mail size={15} /> {email}</a>
          ))}
        </div>
        <div>
          <strong>Explore</strong>
          <button onClick={() => go('collections')}>Products & services</button>
          <button onClick={() => go('about')}>About Omeva</button>
          <button onClick={() => go('process')}>Our process</button>
          <button onClick={() => go('brochure')}>Company brochure</button>
        </div>
        <div>
          <strong>Get in touch</strong>
          <button onClick={() => go('contact')}>Contact</button>
          <button onClick={() => go('quote')}>Request a quote</button>
          <button onClick={() => go('privacy')}>Privacy & confidentiality</button>
        </div>
        <div>
          <strong>Portals</strong>
          <button onClick={() => go('client')}>Client</button>
          <button onClick={() => go('vendor')}>Vendor</button>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} OMEVA GIFTINGS · Corporate & Customized Gifting Solutions
        </div>
      </footer>
    </>
  );
}

function CategoryGrid({ go }) {
  return (
    <div className="category-grid">
      {categories.map((category) => (
        <button className={`category ${category.tone}`} key={category.name} onClick={() => go('quote')}>
          <span className="category-icon">
            <img src={category.image} alt={`${category.name} examples from the OMEVA brochure`} />
          </span>
          <div>
            <h3>{category.name}</h3>
            <p>{category.desc}</p>
            <span className="category-link">Discuss this service →</span>
          </div>
        </button>
      ))}
    </div>
  );
}

function BrochureCallout({ go }) {
  return (
    <section className="brochure-callout">
      <div className="brochure-callout-copy">
        <span className="eyebrow">PRODUCT CATALOGUE 2027</span>
        <h2>See the ideas, materials and <em>possibilities.</em></h2>
        <p>
          Browse the supplied OMEVA catalogue for corporate gifts, customised stationery,
          recognition awards, institutional supplies and event solutions.
        </p>
        <div className="actions">
          <button className="quote" onClick={() => go('brochure')}>
            Explore the brochure <ArrowRight size={18} />
          </button>
          <a className="text-button brochure-download" href="/omeva-company-brochure.pdf" download>
            Download PDF <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <img src="/brochure-preview/page-1.jpg" alt="OMEVA Giftings 2027 product catalogue cover" />
    </section>
  );
}

function AboutPage({ go }) {
  const capabilities = [
    'Customised product sourcing',
    'Product personalisation and branding',
    'Corporate logo application',
    'Fabric and material selection',
    'Sample development and approval',
    'Bulk production coordination',
    'Quality inspection',
    'Nationwide delivery coordination',
  ];

  return (
    <section className="section page">
      <span className="eyebrow">ABOUT OMEVA GIFTINGS</span>
      <h1>Your one-stop <em>customisation partner.</em></h1>
      <p className="intro">
        OMEVA GIFTINGS is a B2B partner for bespoke corporate gifts, institutional supplies,
        uniforms, awards, promotional merchandise and event solutions. We bring product sourcing
        and thoughtful branding together to help organisations create useful, memorable pieces.
      </p>
      <div className="capability-layout">
        <div className="capability-copy">
          <h2>From the brief to <em>the finished order.</em></h2>
          <p>
            Start with the people you want to reach, the occasion and the practical requirements.
            We help shape the product shortlist, branding approach, sample review and production
            plan around your brief.
          </p>
          <button className="quote" onClick={() => go('quote')}>
            Tell us about your project <ArrowRight size={18} />
          </button>
        </div>
        <ul className="capability-list">
          {capabilities.map((capability) => (
            <li key={capability}><CheckCircle2 size={17} /> {capability}</li>
          ))}
        </ul>
      </div>
      <div className="association-panel">
        <span className="eyebrow">ASSOCIATIONS FEATURED IN THE OMEVA BROCHURE</span>
        <div className="association-list">
          <span>East Point Group of Institutions</span>
          <span>Sri Sathya Sai Loka Seva Gurukulam</span>
          <span>One World One Family Mission</span>
        </div>
      </div>
    </section>
  );
}

function BrochurePage({ go }) {
  const pages = [
    { file: 'page-2.jpg', title: 'About us & capabilities', alt: 'OMEVA capabilities and product directory' },
    { file: 'page-3.jpg', title: 'Stationery & personalised gifts', alt: 'Corporate stationery and personalised gifts' },
    { file: 'page-4.jpg', title: 'Gifting & accessories', alt: 'Corporate gifting, drinkware and accessories' },
    { file: 'page-5.jpg', title: 'Awards & recognition', alt: 'Awards, trophies and recognition products' },
    { file: 'page-6.jpg', title: 'Institutional supplies', alt: 'School uniforms, bags, shoes and supplies' },
    { file: 'page-7.jpg', title: 'Sports & event solutions', alt: 'Sports apparel and event merchandise' },
    { file: 'page-8.jpg', title: 'Associations & contact', alt: 'OMEVA institutional associations and contact details' },
  ];

  return (
    <section className="section page brochure-page">
      <span className="eyebrow">OMEVA GIFTINGS · PRODUCT CATALOGUE 2027</span>
      <h1>Thoughtful gifting. <em>Meaningful branding.</em></h1>
      <div className="brochure-lead">
        <img src="/brochure-preview/page-1.jpg" alt="OMEVA Giftings 2027 product catalogue cover" />
        <div>
          <h2>Explore the <em>catalogue.</em></h2>
          <p>
            The eight-page brochure introduces OMEVA’s capabilities and product range, from
            personalised stationery and corporate hampers to awards, uniforms and event merchandise.
          </p>
          <a className="quote brochure-pdf-link" href="/omeva-company-brochure.pdf" target="_blank" rel="noreferrer">
            Open full brochure <FileText size={17} />
          </a>
          <a className="brochure-download-link" href="/omeva-company-brochure.pdf" download>
            Download PDF <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="brochure-pages">
        {pages.map((page, index) => (
          <figure key={page.file}>
            <img src={`/brochure-preview/${page.file}`} alt={page.alt} loading="lazy" />
            <figcaption><span>0{index + 2}</span>{page.title}</figcaption>
          </figure>
        ))}
      </div>
      <div className="brochure-contact">
        <p>Have a project in mind? We can help turn the catalogue into a brief for your team.</p>
        <button className="quote" onClick={() => go('quote')}>
          Request a tailored quote <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

function ContactPage({ go }) {
  return (
    <section className="section page contact-page">
      <span className="eyebrow">CONTACT OMEVA GIFTINGS</span>
      <h1>Let’s create something <em>meaningful.</em></h1>
      <p className="intro">
        Share the occasion, quantity, product type and timeline. Contact details below are taken
        from the supplied OMEVA brochure.
      </p>
      <div className="contact-grid">
        {contacts.emails.map((email) => (
          <a className="contact-card" key={email} href={`mailto:${email}`}>
            <Mail />
            <span>Email for custom quotations</span>
            <strong>{email}</strong>
          </a>
        ))}
      </div>
      <div className="contact-note">
        <p>
          Tell us the delivery city and deadline in your enquiry so we can respond with relevant
          options.
        </p>
      </div>
      <button className="quote" onClick={() => go('quote')}>
        Build a project brief <ArrowRight size={18} />
      </button>
    </section>
  );
}

function PrivacyPage({ go, clearDemoData, notice }) {
  return (
    <section className="section page privacy-page">
      <span className="eyebrow">PRIVACY & CONFIDENTIALITY</span>
      <h1>Your brief stays <em>between the right people.</em></h1>
      <div className="privacy-banner">
        <ShieldCheck size={26} />
        <p>
          This preview is not a secure live service. Do not enter real names, email addresses,
          budgets, delivery addresses or other client information.
        </p>
      </div>
      <div className="privacy-grid">
        <article>
          <h2>What this preview does</h2>
          <p>
            Enquiry details are stored in local browser storage on this device. They are not sent
            to OMEVA, a vendor or a payment provider. Anyone with access to this browser may be
            able to inspect that data. Client reference/email matching is only a demo convenience,
            not sign-in or identity verification.
          </p>
        </article>
        <article>
          <h2>Client and vendor separation</h2>
          <p>
            The intended live workflow is role-restricted: clients see their own quote, sample
            approvals, payment milestones and delivery progress, but no supplier identities or
            vendor-only notes. Vendors receive only the assigned order reference and fulfilment
            instructions they need; client names, direct contacts, budgets, payment records and
            private enquiry notes are excluded.
          </p>
        </article>
        <article>
          <h2>How a live service must protect data</h2>
          <p>
            Privacy must be enforced by an authenticated server, not by hiding fields in a page.
            Each request needs a role check and order-level permission check. Vendor access must
            be limited to assigned jobs, sensitive files must be access-controlled, and access
            should be logged. This preview has no such backend yet.
          </p>
        </article>
        <article>
          <h2>Fonts and contact</h2>
          <p>
            The site currently requests display fonts from Google Fonts when online. For privacy
            sensitive production use, host fonts locally or disclose the external request. The
            brochure lists the OMEVA contact details on the Contact page for questions about this
            notice.
          </p>
        </article>
      </div>
      <div className="privacy-actions">
        <button className="quote" onClick={clearDemoData}>Clear demo data from this browser</button>
        <button className="text-button" onClick={() => go('contact')}>Contact OMEVA <ArrowRight size={17} /></button>
      </div>
      {notice && <p className="notice" role="status">{notice}</p>}
      <p className="privacy-disclaimer">
        This is a plain-language product notice for the website preview, not a legal compliance
        certification. A final privacy policy and retention schedule should be reviewed before a
        production launch.
      </p>
    </section>
  );
}

function ClientOrder({ order }) {
  const status = steps[order.status] || steps[0];
  return (
    <article className="order client-order">
      <div className="order-top">
        <div>
          <span className="ref">{order.id}</span>
          <h3>{order.category}</h3>
          <p>{order.qty} units</p>
        </div>
        <span className="badge">{status}</span>
      </div>
      <div className="progress"><div style={{ width: `${((order.status + 1) / steps.length) * 100}%` }} /></div>
      <p className="muted">Current stage: {status}</p>
    </article>
  );
}

function VendorOrders({ orders, updateOrder }) {
  return (
    <>
      <div className="metric-grid">
        <div className="metric"><ClipboardList /><strong>{orders.length}</strong><span>Orders in workflow</span></div>
        <div className="metric">
          <Package />
          <strong>{orders.filter((order) => order.status >= 6 && order.status < 8).length}</strong>
          <span>In fulfilment</span>
        </div>
        <div className="metric">
          <Truck />
          <strong>{orders.filter((order) => order.status === 8).length}</strong>
          <span>Delivered</span>
        </div>
      </div>
      <div className="order-list">
        {orders.map((order) => (
          <article className="order" key={order.id}>
            <div className="order-top">
              <div>
                <span className="ref">{order.id}</span>
                <h3>{order.category}</h3>
                <p>{order.qty} units</p>
              </div>
              <span className="badge">{vendorSteps[order.status] || vendorSteps[0]}</span>
            </div>
            <label>
              Update workflow stage
              <select value={order.status} onChange={(event) => updateOrder(order.id, event.target.value)}>
                {vendorSteps.map((step, index) => <option value={index} key={step}>{step}</option>)}
              </select>
            </label>
          </article>
        ))}
      </div>
    </>
  );
}

function Process({ go, full = false }) {
  const processSteps = [
    { icon: <ClipboardList />, title: 'Share your brief', desc: 'Tell us the product, quantity, occasion, branding needs and deadline.' },
    { icon: <Sparkles />, title: 'Shortlist & sample', desc: 'Review suitable options, branding methods and a sample where required.' },
    { icon: <Package />, title: 'Approve & produce', desc: 'Confirm the quotation and sample before production is coordinated.' },
    { icon: <Truck />, title: 'Check & dispatch', desc: 'Coordinate quality checks, packing and delivery updates for your order.' },
  ];

  return (
    <section className={`section process ${full ? 'page' : ''}`}>
      <span className="eyebrow">SIMPLE FROM START TO FINISH</span>
      <h2>From your idea to <em>their smile.</em></h2>
      <div className="process-grid">
        {processSteps.map((step, index) => (
          <div className="step" key={step.title}>
            <div className="step-icon">{step.icon}</div>
            <span>0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
      <button className="quote" onClick={() => go('quote')}>
        Plan your gifting <ArrowRight size={18} />
      </button>
    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);
