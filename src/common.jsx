import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Menu,
  ChevronDown,
  MapPin,
  Truck,
  Instagram,
  Facebook,
  Package,
  Droplets,
  Clock3,
} from "lucide-react";
import { SITE_CONFIG, nav } from "./config.js";

export function WhatsApp({ size = 19, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.8 11.7a8.9 8.9 0 0 1-13.1 7.9L3 21l1.4-4.5A8.9 8.9 0 1 1 20.8 11.7Z" />
      <path
        d="M8.2 7.2c-.4.1-.8.6-.8 1.4 0 2.6 3.8 6.7 6.8 6.9.8 0 1.6-.6 1.8-1.1l.1-.8-2.2-1-1 .9c-1.3-.6-2.5-1.8-3.1-3l.8-1.1-.9-2.2Z"
        fill="currentColor"
        strokeWidth=".45"
      />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="ROBZAN Ice Cubes home">
      <img className="brand-cube" src="/media/brand-cube.png" alt="" />
      <img
        className="brand-word"
        src="/media/brand-name.png"
        alt="ROBZAN Ice Cubes"
      />
    </a>
  );
}
export function OrderButton({
  open,
  label = "Order via WhatsApp",
  className = "",
}) {
  return (
    <button className={"btn primary " + className} onClick={() => open()}>
      <WhatsApp />
      {label}
    </button>
  );
}
export function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}
export function PageTitle({ kicker, title, children }) {
  return (
    <header className="page-title">
      <div className="wrap">
        <Eyebrow>{kicker}</Eyebrow>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </header>
  );
}

export function Header({ page, open, onMenu }) {
  const [more, setMore] = React.useState(false);
  const holder = useRef(null);
  useEffect(() => {
    setMore(false);
  }, [page]);
  useEffect(() => {
    if (!more) return;
    const close = (e) => {
      if (!holder.current?.contains(e.target)) setMore(false);
    };
    const escape = (e) => {
      if (e.key === "Escape") {
        setMore(false);
        holder.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", escape);
    };
  }, [more]);
  return (
    <header className="site-header">
      <div className="service-bar">
        <div className="wrap flex items-center justify-between">
          <span>
            <MapPin size={13} />
            {SITE_CONFIG.address}
          </span>
          <span>
            <Truck size={15} /> Scheduled &amp; urgent delivery
          </span>
        </div>
      </div>
      <div className="nav-bar">
        <div className="wrap nav-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.slice(0, 4).map(([key, label]) => (
              <a
                key={key}
                className={key === page ? "active" : ""}
                href={"#" + key}
                aria-current={page === key ? "page" : undefined}
              >
                {label}
              </a>
            ))}
            <div className="more-nav" ref={holder}>
              <button
                className={
                  ["about", "gallery", "reviews", "faq"].includes(page)
                    ? "active"
                    : ""
                }
                aria-expanded={more}
                aria-controls="company-nav"
                onClick={() => setMore(!more)}
              >
                Company <ChevronDown size={13} />
              </button>
              {more && (
                <div className="dropdown" id="company-nav">
                  {nav.slice(4, 8).map(([k, l]) => (
                    <a href={"#" + k} key={k}>
                      {l}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a href="#contact" className={page === "contact" ? "active" : ""}>
              Contact
            </a>
          </nav>
          <div className="nav-actions">
            <button className="nav-order" onClick={() => open()}>
              <WhatsApp size={18} />
              <span>Quick order</span>
            </button>
            <button
              className="mobile-nav-button icon-btn"
              onClick={onMenu}
              aria-label="Open navigation"
            >
              <Menu />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Dialog({ label, close, children, className = "" }) {
  const panel = useRef(null),
    closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    const active = document.activeElement,
      overflow = document.body.style.overflow;
    const bg = document.getElementById("site-content");
    bg.inert = true;
    document.body.style.overflow = "hidden";
    panel.current.focus();
    const key = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [
        ...panel.current.querySelectorAll(
          'a[href],button:not(:disabled),input:not(:disabled),select,textarea,summary,[tabindex="0"]',
        ),
      ].filter((el) => el.offsetParent !== null);
      if (!items.length) {
        e.preventDefault();
        return;
      }
      if (
        e.shiftKey &&
        (document.activeElement === items[0] ||
          document.activeElement === panel.current)
      ) {
        e.preventDefault();
        items.at(-1).focus();
      } else if (!e.shiftKey && document.activeElement === items.at(-1)) {
        e.preventDefault();
        items[0].focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      bg.inert = false;
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", key);
      if (active?.isConnected) active.focus({ preventScroll: true });
    };
  }, []);
  return createPortal(
    <div
      className={"overlay " + className}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className="dialog"
        ref={panel}
      >
        <div className="dialog-heading">
          <span>{label}</span>
          <button
            onClick={close}
            className="icon-btn"
            aria-label={"Close " + label}
          >
            <X size={21} />
          </button>
        </div>
        {children}
      </section>
    </div>,
    document.body,
  );
}

export function ValueStrip() {
  const items = [
    [Droplets, "Purified water", "Multi-stage filtration"],
    [Package, "Flexible bag sizes", "2kg, 3kg, 5kg, 10kg & bulk"],
    [Truck, "Gauteng delivery", "Johannesburg & surrounds"],
    [Clock3, "Dependable supply", "Scheduled & urgent orders"],
  ];
  return (
    <div className="value-strip">
      <div className="wrap values-inner">
        {items.map(([Icon, title, sub]) => (
          <div className="value" key={title}>
            <Icon aria-hidden="true" />
            <div>
              <strong>{title}</strong>
              <small>{sub}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export function Banner({ open }) {
  return (
    <aside className="order-banner">
      <div>
        <Eyebrow>WhatsApp quick order</Eyebrow>
        <h2>Need ice delivered?</h2>
        <p>Tell us your bag sizes, quantities and delivery suburb.</p>
      </div>
      <OrderButton open={open} />
    </aside>
  );
}
export function Footer({ open }) {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-main">
          <div>
            <Brand />
            <p>
              Keeping South Africa chilled,
              <br />
              one delivery at a time.
            </p>
          </div>
          <div className="footer-links">
            <h3>Ice supply</h3>
            <a href="#products">Products &amp; sizes</a>
            <a href="#bulk">Commercial supply</a>
            <a href="#delivery">Ordering &amp; delivery</a>
            <button onClick={() => open()}>WhatsApp quick order</button>
          </div>
          <div className="footer-links">
            <h3>Company</h3>
            {nav.slice(4).map(([k, l]) => (
              <a key={k} href={"#" + k}>
                {l}
              </a>
            ))}
          </div>
          <div className="footer-links">
            <h3>Contact dispatch</h3>
            <a href={"tel:" + SITE_CONFIG.phone.replace(/\s/g, "")}>
              {SITE_CONFIG.phone}
            </a>
            <a href={"mailto:" + SITE_CONFIG.email}>{SITE_CONFIG.email}</a>
            <span>{SITE_CONFIG.address}</span>
            <div className="socials">
              <a
                href={SITE_CONFIG.socials.Instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={19} />
              </a>
              <a
                href={SITE_CONFIG.socials.Facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <Facebook size={19} />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-base">
          © {new Date().getFullYear()} ROBZAN Ice Cubes
        </div>
      </div>
    </footer>
  );
}
