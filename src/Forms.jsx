import React, { useEffect, useState } from "react";
import {
  Plus,
  Minus,
  ClipboardList,
  CalendarDays,
  Store,
  Calculator as CalculatorIcon,
  Check,
  Copy,
  Mail,
} from "lucide-react";
import { Dialog, Eyebrow, WhatsApp } from "./common.jsx";
import { SITE_CONFIG, products, sectors } from "./config.js";
import { recommendBags, orderMessage, whatsappUrl } from "./supply.js";

export function DeliveryArea({
  name = "area",
  value,
  onChange,
  id = "suburb",
  label = "Delivery suburb in Gauteng",
}) {
  return (
    <label>
      {label}
      <input
        list={id + "-areas"}
        name={name}
        required
        maxLength={100}
        value={value}
        onChange={onChange}
        placeholder="Select or enter your suburb"
        autoComplete="address-level2"
        pattern=".*\S.*"
      />
      <datalist id={id + "-areas"}>
        {SITE_CONFIG.suburbs.map((a) => (
          <option key={a} value={a} />
        ))}
      </datalist>
    </label>
  );
}

function readDraft() {
  try {
    return JSON.parse(sessionStorage.getItem("robzan-order") || "{}") || {};
  } catch {
    return {};
  }
}

export function OrderDrawer({ seed, close }) {
  const [draft] = useState(readDraft);
  const [qty, setQty] = useState(
    () => seed?.packs || (seed?.id ? { [seed.id]: 1 } : draft.qty || {}),
  );
  const [area, setArea] = useState(draft.area || ""),
    [urgent, setUrgent] = useState(!!draft.urgent),
    [note] = useState(seed?.note || (!seed ? draft.note : "") || "");
  const [error, setError] = useState("");
  useEffect(() => {
    try {
      sessionStorage.setItem(
        "robzan-order",
        JSON.stringify({ qty, area, urgent, note }),
      );
    } catch {}
  }, [qty, area, urgent, note]);
  const update = (id, v) => {
    setQty((q) => ({
      ...q,
      [id]: Math.max(0, Math.min(99999, Math.floor(Number(v) || 0))),
    }));
    setError("");
  };
  const items = Object.values(qty).reduce(
    (sum, n) => sum + (Number(n) || 0),
    0,
  );
  const send = (e) => {
    e.preventDefault();
    if (!items) {
      setError("Choose at least one bag or speciality pack.");
      return;
    }
    window.open(
      whatsappUrl(orderMessage(qty, area, urgent, note)),
      "_blank",
      "noopener,noreferrer",
    );
  };
  return (
    <Dialog label="WhatsApp quick order" close={close}>
      <form onSubmit={send} className="drawer-form">
        <div className="drawer-intro">
          <div className="small-icon">
            <WhatsApp size={22} />
          </div>
          <h2>Build your order</h2>
          <p>
            Choose your ice. Dispatch will confirm the price, stock and delivery
            slot on WhatsApp.
          </p>
        </div>
        {note && <div className="calc-note">{note}</div>}
        <fieldset className="order-items">
          <legend>Bag &amp; pack quantities</legend>
          {products.map((p) => (
            <div className="order-row" key={p.id}>
              <img src={"/media/" + p.photo + ".webp"} alt="" />
              <span>{p.title}</span>
              <div className="stepper">
                <button
                  type="button"
                  aria-label={"Remove one " + p.title}
                  disabled={!qty[p.id]}
                  onClick={() => update(p.id, (qty[p.id] || 0) - 1)}
                >
                  <Minus size={14} />
                </button>
                <input
                  aria-label={p.title + " quantity"}
                  type="number"
                  min="0"
                  max="99999"
                  step="1"
                  value={qty[p.id] || 0}
                  onFocus={(e) => e.target.select()}
                  onChange={(e) => update(p.id, e.target.value)}
                />
                <button
                  type="button"
                  aria-label={"Add one " + p.title}
                  onClick={() => update(p.id, (qty[p.id] || 0) + 1)}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          ))}
        </fieldset>
        <DeliveryArea
          id="order"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        />
        <label className="check-label">
          <input
            type="checkbox"
            checked={urgent}
            onChange={(e) => setUrgent(e.target.checked)}
          />
          Urgent delivery requested
        </label>
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        <button className="btn primary w-full" type="submit">
          <WhatsApp /> Continue to WhatsApp
        </button>
        <small className="form-note">
          Review and send your message in WhatsApp.
        </small>
      </form>
    </Dialog>
  );
}

export function Calculator({ open }) {
  const [mode, setMode] = useState("event"),
    [people, setPeople] = useState("50"),
    [hours, setHours] = useState("4");
  const calc = recommendBags(mode, people, hours),
    desc =
      mode === "event"
        ? people + " guests for " + hours + " hours"
        : people + " daily venue covers";
  return (
    <section className="calculator" id="calculator">
      <div className="calc-head">
        <div className="small-icon">
          <CalculatorIcon size={24} />
        </div>
        <div>
          <Eyebrow>Volume planning</Eyebrow>
          <h2>Ice calculator</h2>
        </div>
      </div>
      <div className="calc-grid">
        <div>
          <div className="switcher">
            {[
              ["event", "Event", CalendarDays],
              ["venue", "Commercial venue", Store],
            ].map(([k, l, I]) => (
              <button
                key={k}
                aria-pressed={mode === k}
                onClick={() => setMode(k)}
              >
                <I size={16} />
                {l}
              </button>
            ))}
          </div>
          <div className="form-grid">
            <label>
              {mode === "event" ? "Number of guests" : "Daily venue covers"}
              <input
                type="number"
                min="1"
                max="100000"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
              />
            </label>
            {mode === "event" && (
              <label>
                Event duration (hours)
                <input
                  type="number"
                  min="1"
                  max="24"
                  step=".5"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                />
              </label>
            )}
          </div>
          <p className="form-note">
            {mode === "event"
              ? "Allow 150 g per guest per hour for drinks."
              : "Allow 500 g per daily cover for drinks service."}{" "}
            Allow extra for ice baths, hot weather and cooler boxes.
          </p>
        </div>
        <div className="calc-result" aria-live="polite">
          <small>Recommended order</small>
          <strong>
            {calc ? calc.total : "—"} <em>kg</em>
          </strong>
          <p>
            {calc
              ? Object.entries(calc.packs)
                  .map(
                    ([k, q]) => q + " × " + k + " bag" + (q === 1 ? "" : "s"),
                  )
                  .join(" + ")
              : "Enter valid quantities to see an estimate."}
          </p>
          <button
            className="btn primary"
            disabled={!calc}
            onClick={() =>
              open({
                packs: calc.packs,
                note:
                  "Calculator estimate: " +
                  desc +
                  ". Estimated need " +
                  calc.target +
                  " kg; recommended order " +
                  calc.total +
                  " kg.",
              })
            }
          >
            <WhatsApp />
            Order this estimate
          </button>
        </div>
      </div>
    </section>
  );
}

function PreparedMessage({ message, channel = "whatsapp", subject, reset }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="prepared">
      <div className="small-icon">
        <ClipboardList />
      </div>
      <h3>Your {channel === "email" ? "enquiry" : "quote request"} is ready</h3>
      <p>Check the details, then send your message to dispatch.</p>
      <pre>{message}</pre>
      <div className="button-row">
        <a
          className="btn primary"
          href={
            channel === "email"
              ? "mailto:" +
                SITE_CONFIG.email +
                "?subject=" +
                encodeURIComponent(subject) +
                "&body=" +
                encodeURIComponent(message)
              : whatsappUrl(message)
          }
          target={channel === "email" ? undefined : "_blank"}
          rel="noreferrer"
        >
          {channel === "email" ? <Mail size={17} /> : <WhatsApp />}
          {channel === "email" ? "Open email draft" : "Send via WhatsApp"}
        </a>
        <button className="btn secondary" type="button" onClick={reset}>
          Edit details
        </button>
      </div>
      <button
        type="button"
        className="text-btn copy-btn"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(message);
            setCopied(true);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}{" "}
        {copied ? "Message copied" : "Copy message"}
      </button>
    </div>
  );
}

export function QuoteForm() {
  const [message, setMessage] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setMessage(
      [
        "Hello ROBZAN, please quote on the following ice supply.",
        "Business / event: " + f.get("business"),
        "Sector: " + f.get("sector"),
        "Bag sizes and estimated volume: " + f.get("volume"),
        "Delivery area: " + f.get("area"),
        "Schedule: " + f.get("schedule"),
        "Urgent: " + (f.has("urgent") ? "Yes" : "No"),
        f.get("notes") ? "Timing and notes: " + f.get("notes") : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );
  };
  return (
    <section id="quote" className="form-section">
      <div>
        <Eyebrow>Commercial enquiries</Eyebrow>
        <h2>Request a bulk quote</h2>
        <p>
          Tell us what you need and where it’s going. We’ll confirm quantities,
          pricing and available delivery slots.
        </p>
      </div>
      <div className="form-panel">
        <form hidden={!!message} onSubmit={submit}>
          <div className="form-grid">
            <label>
              Business or event name
              <input
                name="business"
                required
                maxLength={140}
                autoComplete="organization"
              />
            </label>
            <label>
              Sector
              <select required name="sector" defaultValue="">
                <option value="" disabled>
                  Select a sector
                </option>
                {sectors.map(([t]) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="full">
              Bag sizes &amp; estimated volume
              <input
                required
                name="volume"
                placeholder="e.g. 20 × 5kg bags per week"
                maxLength={180}
              />
            </label>
            <DeliveryArea id="quote-area" />
            <label>
              Supply schedule
              <select name="schedule">
                <option>One-off order</option>
                <option>Recurring daily</option>
                <option>Recurring weekly</option>
                <option>Other recurring schedule</option>
              </select>
            </label>
            <label className="full">
              Delivery date, timing or notes (optional)
              <textarea name="notes" rows="3" maxLength={1200} />
            </label>
          </div>
          <label className="check-label">
            <input name="urgent" type="checkbox" />
            Urgent delivery requested
          </label>
          <button className="btn primary">
            <WhatsApp />
            Prepare quote request
          </button>
        </form>
        {message && (
          <PreparedMessage message={message} reset={() => setMessage("")} />
        )}
      </div>
    </section>
  );
}

export function EnquiryForm() {
  const [result, setResult] = useState(null);
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setResult({
      message: [
        "Hello ROBZAN Ice Cubes,",
        f.get("message"),
        "From: " + f.get("name"),
        "Reply email: " + f.get("email"),
      ].join("\n\n"),
      subject: "ROBZAN enquiry — " + f.get("name"),
    });
  };
  return (
    <div className="form-panel">
      <form hidden={!!result} onSubmit={submit}>
        <h2>General enquiry</h2>
        <div className="form-grid">
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={160}
            />
          </label>
          <label className="full">
            How can we help?
            <textarea
              name="message"
              required
              rows="5"
              maxLength={2000}
              placeholder="Tell us about your enquiry"
            />
          </label>
        </div>
        <button className="btn primary">
          <Mail size={17} />
          Prepare email enquiry
        </button>
      </form>
      {result && (
        <PreparedMessage
          channel="email"
          {...result}
          reset={() => setResult(null)}
        />
      )}
    </div>
  );
}
