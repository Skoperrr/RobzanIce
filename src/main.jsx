import React, { useEffect, useLayoutEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/dm-sans/wght-italic.css";
import "@fontsource-variable/manrope/wght.css";
import { Header, Footer, Dialog, WhatsApp } from "./common.jsx";
import { OrderDrawer } from "./Forms.jsx";
import {
  HomeContent,
  ProductsPage,
  BulkPage,
  AboutPage,
  DeliveryPage,
  GalleryPage,
  ReviewsPage,
  FaqPage,
  ContactPage,
} from "./Pages.jsx";
import Hero from "./Hero.jsx";
import { nav } from "./config.js";
import "./style.css";

const pages = {
  products: ProductsPage,
  bulk: BulkPage,
  about: AboutPage,
  delivery: DeliveryPage,
  gallery: GalleryPage,
  reviews: ReviewsPage,
  faq: FaqPage,
  contact: ContactPage,
};
function locationRoute() {
  return window.location.hash.slice(1).split("/");
}
function App() {
  const [route, setRoute] = useState(locationRoute),
    [order, setOrder] = useState(null),
    [menu, setMenu] = useState(false);
  const [page = "home", anchor] = route[0] ? route : ["home"];
  useEffect(() => {
    const change = () => {
      setOrder(null);
      setMenu(false);
      setRoute(locationRoute());
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useLayoutEffect(() => {
    const title = nav.find(([k]) => k === page)?.[1] || "Page not found";
    document.title =
      (page === "home" ? "Purified Ice & Gauteng Supply" : title) +
      " | ROBZAN Ice Cubes";
    if (anchor)
      document
        .getElementById(anchor)
        ?.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [page, anchor]);
  const open = (seed) => {
    setMenu(false);
    setOrder({ seed });
  };
  const Page = pages[page];
  return (
    <>
      <div id="site-content">
        <a
          className="skip-link"
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("main").focus();
          }}
        >
          Skip to content
        </a>
        <Header page={page} open={open} onMenu={() => setMenu(true)} />
        <main
          id="main"
          tabIndex={-1}
          className={page === "home" ? "" : "inner-page"}
        >
          {page === "home" ? (
            <>
              <Hero open={open} />
              <HomeContent open={open} />
            </>
          ) : Page ? (
            <Page key={page} open={open} />
          ) : (
            <div className="wrap section-pad">
              <h1>Page not found</h1>
              <a className="btn primary" href="#home">
                Return home
              </a>
            </div>
          )}
        </main>
        <Footer open={open} />
        <button
          className="floating-order"
          aria-label="Open WhatsApp quick order"
          onClick={() => open()}
        >
          <WhatsApp size={24} />
          <span>Quick order</span>
        </button>
      </div>
      {order && <OrderDrawer seed={order.seed} close={() => setOrder(null)} />}
      {menu && (
        <Dialog label="Navigation" close={() => setMenu(false)}>
          <nav className="menu-links">
            {nav.map(([k, l]) => (
              <a
                href={"#" + k}
                aria-current={page === k ? "page" : undefined}
                key={k}
                onClick={() => setMenu(false)}
              >
                {l}
              </a>
            ))}
          </nav>
          <button className="btn primary menu-order" onClick={() => open()}>
            <WhatsApp />
            Quick order
          </button>
        </Dialog>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
