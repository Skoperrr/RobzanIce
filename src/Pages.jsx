import React, { useState } from "react";
import {
  Droplets,
  Package,
  Truck,
  CalendarDays,
  Clock3,
  Store,
  GlassWater,
  PartyPopper,
  House,
  BriefcaseBusiness,
  Martini,
  Boxes,
  Check,
  Snowflake,
  MapPin,
  Mail,
  Phone,
  Instagram,
  Facebook,
  Plus,
  Minus,
  Expand,
  MessageSquareQuote,
  ShieldCheck,
  Handshake,
  SlidersHorizontal,
  ClipboardList,
  Mountain,
  PackageCheck,
} from "lucide-react";
import { SITE_CONFIG, products, sectors } from "./config.js";
import {
  OrderButton,
  Eyebrow,
  PageTitle,
  Banner,
  Dialog,
  WhatsApp,
} from "./common.jsx";
import { Calculator, QuoteForm, EnquiryForm } from "./Forms.jsx";
import { whatsappUrl } from "./supply.js";

const sectorIcons = [
  House,
  PartyPopper,
  GlassWater,
  Martini,
  Store,
  BriefcaseBusiness,
  Boxes,
];
const services = [
  [
    Boxes,
    "Bulk ice supply",
    "Larger quantities for busy service days, major events and commercial buyers.",
  ],
  [
    CalendarDays,
    "Scheduled commercial supply",
    "Agree a replenishment day and volume around your normal trading cycle.",
  ],
  [
    Store,
    "Freezer stocking",
    "Stock and replenish freezers for forecourts, liquor retailers, supermarkets and convenience stores.",
  ],
  [
    PartyPopper,
    "Event ice supply",
    "Plan drinks service and cooler stock for weddings, parties, festivals and corporate functions.",
  ],
  [
    Clock3,
    "Emergency deliveries",
    "Send your suburb, quantity and deadline. Dispatch will check current stock and vehicle availability.",
  ],
];
const differences = [
  ["Purified water", "Multi-stage filtration before freezing."],
  ["Hygienic production", "Controlled freezing and food-grade handling."],
  [
    "Quality products",
    "Clear cubes for cooling drinks without unwanted flavours.",
  ],
  ["Flexible packaging", "Choose 2kg, 3kg, 5kg and 10kg bags."],
  ["Competitive value", "A quote matched to the order volume and route."],
  ["Customised supply", "Quantities and schedules that fit your operation."],
  [
    "Reliable service",
    "Stock and delivery arrangements confirmed with dispatch.",
  ],
  ["Commercial partnerships", "Ongoing replenishment for regular buyers."],
];
const principles = [
  [
    Droplets,
    "Quality & purity",
    "We filter our water and use food-grade handling from production to packing.",
  ],
  [
    Handshake,
    "Customer satisfaction",
    "We ask what you need, from the bag size to the best time to deliver.",
  ],
  [
    ShieldCheck,
    "Integrity & professionalism",
    "We communicate honestly, take responsibility for orders and maintain strict hygiene.",
  ],
  [
    Clock3,
    "Reliability & consistency",
    "We plan for punctual deliveries and consistent stock on agreed schedules.",
  ],
  [
    SlidersHorizontal,
    "Flexibility & convenience",
    "Choose custom quantities, practical bag sizes and scheduled or on-demand delivery.",
  ],
  [
    Mountain,
    "Growth & innovation",
    "We improve production processes and invest in the infrastructure our customers need.",
  ],
];
const questions = [
  [
    "Which ice products and bag sizes can I order?",
    "Our retail cube bags come in 2kg, 3kg, 5kg and 10kg sizes. We also supply crushed ice and high-clarity cocktail ice. Ask dispatch about the available pack sizes for speciality products.",
  ],
  [
    "Is there a minimum order for delivery or collection?",
    "Delivery minimums depend on your suburb, route and order volume. Send us your requirements for a confirmed minimum and delivery charge. Contact dispatch before travelling to arrange collection and confirm stock.",
  ],
  [
    "Which areas do you deliver to?",
    "We operate from Johannesburg and supply Gauteng and surrounding areas. Include your exact suburb or venue address so dispatch can confirm coverage, the delivery charge and an available slot.",
  ],
  [
    "Can I request urgent or same-day ice?",
    "Yes. Choose urgent delivery in the quick-order builder and provide your suburb and quantities. Same-day supply depends on available stock, route capacity and order timing.",
  ],
  [
    "How does commercial freezer stocking work?",
    "Tell us your freezer capacity, bag mix, average sales and preferred delivery days. We agree replenishment quantities, pricing and stock checks with your business before the first delivery.",
  ],
  [
    "What payment options are available?",
    "Dispatch confirms available payment methods, the total and any deposit with your quotation. For recurring supply, payment terms are agreed before the first scheduled order.",
  ],
  [
    "How is bulk pricing calculated?",
    "We quote on your product mix, order volume, frequency and delivery area. Use the bulk quote form to request the price for your requirements.",
  ],
];
const deliverySteps = [
  [
    ClipboardList,
    "Enquiry & volume estimate",
    "Tell us your suburb, date and quantities by WhatsApp, phone or form. Use the ice calculator if you are planning an event.",
  ],
  [
    MessageSquareQuote,
    "Tailored quotation",
    "We confirm the bag mix, retail or bulk price, delivery charge and payment arrangements.",
  ],
  [
    CalendarDays,
    "Order confirmation & scheduling",
    "Once the quote is agreed, we confirm your collection, one-off delivery or recurring slot.",
  ],
  [
    PackageCheck,
    "Purified production & food-grade packaging",
    "Filtered water is frozen under controlled conditions. We seal the clear ice in food-grade bags from 2kg to 10kg.",
  ],
  [
    Truck,
    "Refrigerated delivery & freezer stocking",
    "We coordinate cold-chain dispatch across Gauteng and replenish commercial freezers as agreed.",
  ],
];

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}
function ProductCards({ data, open }) {
  return (
    <div className="product-grid">
      {data.map((p) => (
        <article className="product-card" key={p.id}>
          <div className="product-photo">
            <img
              src={"/media/" + p.photo + ".webp"}
              alt={p.title + " from ROBZAN Ice Cubes"}
              loading="lazy"
            />
            {p.kg && <span className="weight-tag">{p.kg} kg</span>}
          </div>
          <div className="product-info">
            <small>{p.type}</small>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <button
              className="product-order"
              onClick={() => open({ id: p.id })}
            >
              <WhatsApp size={16} />
              Order on WhatsApp
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
function Industries() {
  return (
    <section className="section-pad">
      <SectionHeading eyebrow="Who we supply" title="Industries served" />
      <div className="industry-grid">
        {sectors.map(([t, s], i) => {
          const I = sectorIcons[i];
          return (
            <article key={t}>
              <I size={23} />
              <h3>{t}</h3>
              <p>{s}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export function HomeContent({ open }) {
  return (
    <div className="wrap">
      <section className="section-pad">
        <SectionHeading eyebrow="Products & sizes" title="Our ice range">
          <a className="btn secondary small" href="#products">
            View catalogue
          </a>
        </SectionHeading>
        <ProductCards data={products} open={open} />
      </section>
      <Industries />
      <Banner open={open} />
    </div>
  );
}
export function ProductsPage({ open }) {
  const [filter, setFilter] = useState("All products");
  return (
    <>
      <PageTitle kicker="Ice supply" title="Products & sizes">
        Sealed bags for the home freezer, event coolers and trade. Choose your
        ice or calculate the volume for your next order.
      </PageTitle>
      <div className="wrap">
        <section className="section-pad">
          <div className="filter-row">
            {["All products", "Retail bagged ice", "Speciality ice"].map(
              (f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                >
                  {f}
                </button>
              ),
            )}
            <a className="calc-link" href="#products/calculator">
              Ice calculator
            </a>
          </div>
          <ProductCards
            data={products.filter(
              (p) => filter === "All products" || p.type === filter,
            )}
            open={open}
          />
        </section>
        <Calculator open={open} />
        <Banner open={open} />
      </div>
    </>
  );
}

export function AboutPage({ open }) {
  return (
    <>
      <PageTitle kicker="About ROBZAN" title="Made in Johannesburg.">
        Pure Ice. Perfect Chill. Reliable Supply.
      </PageTitle>
      <div className="wrap">
        <section className="split-feature section-pad">
          <img
            src="/media/production.webp"
            alt="Illustration of hygienic stainless steel ice production"
            loading="lazy"
          />
          <div>
            <Eyebrow>Our company</Eyebrow>
            <h2>Ice from source to delivery</h2>
            <p>
              ROBZAN Ice Cubes is a proudly South African ice manufacturer,
              packer and distributor based in Johannesburg. We filter our water,
              make our ice from scratch and pack it under controlled, hygienic
              conditions.
            </p>
            <p>
              We supply households and commercial customers across Gauteng and
              surrounding areas. From a bag for a family braai to a regular
              freezer delivery, we work to your quantities, packaging choices
              and schedule.
            </p>
          </div>
        </section>
        <div className="mission-grid">
          <article>
            <Eyebrow>Our mission</Eyebrow>
            <h3>Dependable ice supply</h3>
            <p>
              We manufacture crystal-clear, hygienic, long-lasting ice and
              support each order with personal service. We want ROBZAN to be
              recognised for quality, affordability, reliability and customer
              satisfaction.
            </p>
          </article>
          <article>
            <Eyebrow>Our vision</Eyebrow>
            <h3>Grow from Gauteng</h3>
            <p>
              Our ambition is to become a leading South African ice supplier. We
              plan to expand into other provinces through more production
              capacity, cold storage, refrigerated vehicles and distribution
              partnerships that create meaningful jobs.
            </p>
          </article>
        </div>
        <section className="section-pad">
          <SectionHeading
            eyebrow="How we work"
            title="Our values & principles"
          />
          <div className="info-grid">
            {principles.map(([I, t, s]) => (
              <article key={t}>
                <I />
                <h3>{t}</h3>
                <p>{s}</p>
              </article>
            ))}
          </div>
        </section>
        <Banner open={open} />
      </div>
    </>
  );
}

export function BulkPage({ open }) {
  return (
    <>
      <PageTitle kicker="Commercial supply" title="Bulk & recurring orders">
        Ice for the trading day, a full event calendar or a weekend rush.
        Arrange the bag mix and replenishment schedule with dispatch.
      </PageTitle>
      <div className="wrap">
        <QuoteForm />
        <section className="section-pad">
          <SectionHeading
            eyebrow="Supply arrangements"
            title="Commercial ice services"
          />
          <div className="info-grid">
            {services.map(([I, t, s]) => (
              <article key={t}>
                <I />
                <h3>{t}</h3>
                <p>{s}</p>
              </article>
            ))}
          </div>
        </section>
        <Industries />
        <section className="section-pad">
          <SectionHeading
            eyebrow="Our supply standards"
            title="Why choose ROBZAN?"
          />
          <div className="difference-grid">
            {differences.map(([t, s]) => (
              <article key={t}>
                <Check size={20} />
                <div>
                  <strong>{t}</strong>
                  <p>{s}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <Banner open={open} />
      </div>
    </>
  );
}

const gallery = [
  ["bag5", "Retail cube bags", "Products & Packaging"],
  ["crushed", "Freshly crushed ice", "Products & Packaging"],
  ["cocktail", "Clear cocktail cubes", "Products & Packaging"],
  ["production", "Hygienic ice production", "Purification & Production"],
  ["faucet", "Purified water intake", "Purification & Production"],
  ["maker", "Controlled freezing", "Purification & Production"],
  ["delivery", "Refrigerated dispatch", "Cold Storage & Fleet"],
  ["hospitality", "Ice for drinks service", "Hospitality & Events"],
];
export function GalleryPage({ open }) {
  const [filter, setFilter] = useState("All"),
    [photo, setPhoto] = useState(null);
  return (
    <>
      <PageTitle kicker="Inside the process" title="Gallery">
        Explore the products, equipment and cold-chain work behind a Gauteng ice
        order.
      </PageTitle>
      <div className="wrap">
        <section className="section-pad">
          <div className="filter-row">
            {["All", ...new Set(gallery.map((p) => p[2]))].map((t) => (
              <button
                key={t}
                aria-pressed={t === filter}
                onClick={() => setFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="gallery-grid">
            {gallery
              .filter((p) => filter === "All" || p[2] === filter)
              .map((p) => (
                <button
                  className={
                    "gallery-card " +
                    (["faucet", "maker"].includes(p[0]) ? "equipment" : "")
                  }
                  onClick={() => setPhoto(p)}
                  key={p[0]}
                >
                  <div>
                    <img
                      src={"/media/" + p[0] + ".webp"}
                      loading="lazy"
                      alt={p[1]}
                    />
                    <span>
                      <Expand size={16} />
                    </span>
                  </div>
                  <small>{p[2]}</small>
                  <h3>{p[1]}</h3>
                </button>
              ))}
          </div>
          <p className="form-note gallery-note">
            Gallery images illustrate our products and supply process.
          </p>
        </section>
        <Banner open={open} />
      </div>
      {photo && (
        <Dialog
          label={photo[1]}
          close={() => setPhoto(null)}
          className="lightbox"
        >
          <img src={"/media/" + photo[0] + ".webp"} alt={photo[1]} />
          <p>{photo[2]}</p>
        </Dialog>
      )}
    </>
  );
}

export function DeliveryPage({ open }) {
  return (
    <>
      <PageTitle kicker="Ordering & delivery" title="From enquiry to delivery">
        Five steps to an agreed order, from the first volume estimate to ice in
        your freezer.
      </PageTitle>
      <div className="wrap">
        <section className="delivery-layout section-pad">
          <ol className="timeline">
            {deliverySteps.map(([I, t, s], i) => (
              <li key={t}>
                <span className="step-number">0{i + 1}</span>
                <div>
                  <I size={21} />
                  <h3>{t}</h3>
                  <p>{s}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="delivery-aside">
            <img
              src="/media/delivery.webp"
              alt="Illustrative refrigerated delivery vehicle"
              loading="lazy"
            />
            <div>
              <Eyebrow>Delivery coverage</Eyebrow>
              <h3>Johannesburg &amp; Gauteng</h3>
              <p>
                Share your suburb and preferred time. Dispatch confirms the
                route, delivery minimum and slot before the order is final.
              </p>
              <OrderButton open={open} label="Check delivery" />
            </div>
          </aside>
        </section>
        <Banner open={open} />
      </div>
    </>
  );
}

export function ReviewsPage({ open }) {
  return (
    <>
      <PageTitle kicker="Customer feedback" title="Customer reviews">
        Feedback from the people who serve, stock and use our ice.
      </PageTitle>
      <div className="wrap">
        <section className="split-feature section-pad">
          <img
            src="/media/hospitality.webp"
            alt="Ice in drinks at a hospitality event"
            loading="lazy"
          />
          <div>
            <Eyebrow>After your delivery</Eyebrow>
            <h2>How was your order?</h2>
            <p>
              Whether you run a bar, manage a forecourt freezer or planned an
              event, we’d like to hear how the ice held up and how your delivery
              went.
            </p>
            <p>We publish customer comments here with their permission.</p>
            <a
              className="btn primary"
              target="_blank"
              rel="noreferrer"
              href={whatsappUrl(
                "Hello ROBZAN, I would like to share feedback on my ice order.\nOrder date and suburb: \nMy experience: ",
              )}
            >
              <WhatsApp />
              Share your experience
            </a>
          </div>
        </section>
        {SITE_CONFIG.reviews.length > 0 && (
          <div className="info-grid">
            {SITE_CONFIG.reviews.map((r) => (
              <blockquote key={r.name}>
                <p>{r.quote}</p>
                <cite>
                  {r.name} · {r.business}
                </cite>
              </blockquote>
            ))}
          </div>
        )}
        <Banner open={open} />
      </div>
    </>
  );
}

export function FaqPage({ open }) {
  return (
    <>
      <PageTitle kicker="Order support" title="Frequently asked questions">
        Bag sizes, delivery arrangements and the details to confirm before you
        order.
      </PageTitle>
      <div className="wrap faq-layout section-pad">
        <div className="faq-list">
          {questions.map(([t, s]) => (
            <details key={t}>
              <summary>
                {t}
                <Plus className="closed" size={19} />
                <Minus className="opened" size={19} />
              </summary>
              <p>{s}</p>
            </details>
          ))}
        </div>
        <aside className="faq-aside">
          <Snowflake />
          <h3>Have a specific order in mind?</h3>
          <p>Send dispatch your suburb and quantities for a tailored answer.</p>
          <OrderButton open={open} label="Ask on WhatsApp" />
        </aside>
      </div>
    </>
  );
}

export function ContactPage({ open }) {
  const links = [
    [
      Phone,
      "Telephone",
      SITE_CONFIG.phone,
      "tel:" + SITE_CONFIG.phone.replace(/\s/g, ""),
    ],
    [Mail, "Email", SITE_CONFIG.email, "mailto:" + SITE_CONFIG.email],
    [MapPin, "Service area", SITE_CONFIG.address],
    [Clock3, "Operating hours", SITE_CONFIG.hours],
  ];
  return (
    <>
      <PageTitle kicker="Contact us" title="Speak to dispatch">
        For stock, delivery slots or a commercial supply enquiry, get in touch
        with our Johannesburg team.
      </PageTitle>
      <div className="wrap">
        <section className="contact-grid section-pad">
          <div className="contact-details">
            <h2>Contact details</h2>
            {links.map(([I, t, s, href]) => (
              <div className="contact-row" key={t}>
                <I size={21} />
                <div>
                  <small>{t}</small>
                  {href ? <a href={href}>{s}</a> : <span>{s}</span>}
                </div>
              </div>
            ))}
            <div className="contact-row">
              <WhatsApp size={22} />
              <div>
                <small>WhatsApp quick-chat</small>
                <button onClick={() => open()}>Start an order enquiry</button>
              </div>
            </div>
            <div className="socials">
              {Object.entries(SITE_CONFIG.socials).map(([k, u]) => (
                <a href={u} key={k} target="_blank" rel="noreferrer">
                  {k === "Instagram" ? (
                    <Instagram size={16} />
                  ) : (
                    <Facebook size={16} />
                  )}{" "}
                  {k}
                </a>
              ))}
            </div>
          </div>
          <EnquiryForm />
        </section>
        <Banner open={open} />
      </div>
    </>
  );
}
