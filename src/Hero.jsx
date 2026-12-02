import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Droplet,
  Snowflake,
  PackageCheck,
  MapPin,
  Mouse,
  ClipboardList,
} from "lucide-react";
import { OrderButton, ValueStrip } from "./common.jsx";
gsap.registerPlugin(ScrollTrigger);

const phases = [
  {
    label: "Purification",
    title: "Water intake",
    callout: "Multi-Stage Water Filtration & Purification",
    icon: Droplet,
  },
  {
    label: "Freezing",
    title: "Controlled freezing",
    callout: "Controlled Hygienic Freezing — Slow-Melting Crystal Clarity",
    icon: Snowflake,
  },
  {
    label: "Packaging",
    title: "Sealed packaging",
    callout: "Food-Grade Sealed Packaging — Ready for Gauteng Dispatch",
    icon: PackageCheck,
  },
];
const clamp = (v) => Math.min(1, Math.max(0, v));
function ramp(v, a, b) {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function ProcessBoard({ active, choose, art }) {
  const stage = phases[active],
    Icon = stage.icon;
  return (
    <div className="process-frame">
      <div className="process-board">
        <div className="process-field">
          <div className="board-top">
            <span className="board-name">
              <i />
              Production process
            </span>
            <span className="board-index">
              0{active + 1} <b>/</b> 03
            </span>
          </div>
          <svg
            className="process-art"
            ref={art}
            viewBox="0 0 590 356"
            aria-label={"Production stage " + (active + 1) + ": " + stage.title}
            role="img"
          >
            <defs>
              <linearGradient id="water" x1="0" x2="1" y1="0" y2="0">
                <stop stopColor="#49aace" stopOpacity=".65" />
                <stop offset=".24" stopColor="#d6f6ff" stopOpacity=".9" />
                <stop offset=".46" stopColor="#78d2ed" />
                <stop offset=".69" stopColor="#f6feff" />
                <stop offset="1" stopColor="#38bdf8" stopOpacity=".62" />
              </linearGradient>
              <radialGradient id="floor">
                <stop stopColor="#688697" stopOpacity=".2" />
                <stop offset="1" stopColor="#9eb4c0" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="ice" x2="1" y2="1">
                <stop stopColor="white" stopOpacity=".85" />
                <stop offset=".48" stopColor="#b5e8fc" stopOpacity=".65" />
                <stop offset=".82" stopColor="#ecfaff" stopOpacity=".92" />
                <stop offset="1" stopColor="#70add2" stopOpacity=".7" />
              </linearGradient>
              <clipPath id="chamber">
                <polygon points="22.8,28.4 131,25.6 125.4,88.1 15.2,90.9" />
              </clipPath>
              <g id="ice-cube">
                <path
                  d="m0 4 7-4 9 3v10l-8 4-8-3z"
                  fill="url(#ice)"
                  stroke="#c8eafa"
                  strokeWidth=".9"
                />
                <path
                  d="m0 4 8 3 8-4M8 7v10"
                  stroke="white"
                  fill="none"
                  strokeWidth=".9"
                />
              </g>
            </defs>
            <g fill="none" stroke="#acc8d9" strokeWidth="0.75">
              <circle
                cx="309"
                cy="167"
                r="122"
                strokeDasharray="3 7"
                opacity=".75"
              />
              <circle cx="309" cy="167" r="143" opacity=".49" />
              <path d="M145 168h12m305 0h13M309 17v10m0 278v13M41 59h11m-5.5-5.5v11m497 180h11m-5.5-5.5v11" />
            </g>
            <g className="tap-rig">
              <ellipse cx="106" cy="316" rx="101" ry="16" fill="url(#floor)" />
              <image href="/media/faucet-body.webp" width="222" height="322" />
              <image
                className="tap-lever"
                href="/media/faucet-lever.webp"
                width="222"
                height="322"
              />
            </g>
            <g className="stream">
              <path
                className="stream-body"
                d="M-5 0 Q-4 49 -3 100L4 100 Q3 45 5 0Z"
                fill="url(#water)"
              />
              <g fill="none" stroke="white" strokeWidth="1.15" opacity=".82">
                <path
                  className="water-streak"
                  d="M-2 1Q0 38 -1 100"
                  strokeDasharray="12 7 8 6"
                />
                <path
                  className="water-streak delay"
                  d="M2 0Q1 47 2 100"
                  strokeDasharray="9 5 16 8"
                />
              </g>
            </g>
            <g className="machine-rig" opacity="0">
              <ellipse cx="96" cy="282" rx="105" ry="12" fill="url(#floor)" />
              <image href="/media/maker.webp" width="190" height="284" />
              <g clipPath="url(#chamber)">
                <path
                  d="M10 10h130v88H10z"
                  className="chamber-lit"
                  fill="#47bfff"
                  opacity="0"
                />
                <g className="forming-cubes">
                  {[
                    [23, 78],
                    [41, 76],
                    [61, 75],
                    [85, 76],
                    [103, 73],
                    [31, 64],
                    [50, 65],
                    [77, 64],
                    [99, 62],
                    [53, 53],
                    [84, 50],
                  ].map(([x, y], i) => (
                    <use
                      key={x + "," + y}
                      className="forming-cube"
                      href="#ice-cube"
                      x={x}
                      y={y}
                      opacity="0"
                    />
                  ))}
                </g>
              </g>
              <rect
                x="59.5"
                y="127"
                width="18.5"
                height="9"
                rx="1"
                fill="#123648"
              />
              <text
                x="68.5"
                y="134"
                fontFamily="monospace"
                fontSize="5.8"
                textAnchor="middle"
                fontWeight="bold"
                fill="#38bdf8"
              >
                00:15
              </text>
            </g>
            <g className="bag-rig" opacity="0">
              <ellipse cx="316" cy="306" rx="220" ry="18" fill="url(#floor)" />
              <image
                href="/media/bag-group.webp"
                x="82"
                y="46"
                width="444"
                height="265"
                preserveAspectRatio="xMidYMax meet"
              />
            </g>
            <g className="leader" fill="none" stroke="#5099b8" strokeWidth="1">
              <path d="M146 271h45l88-82" />
              <circle cx="279" cy="189" r="3" fill="#29ABE2" stroke="#f3f8fc" />
            </g>
          </svg>
          <div className="process-callout">
            <div className="callout-icon">
              <Icon size={19} />
            </div>
            <div>
              <small>Process 0{active + 1}</small>
              <strong>{stage.callout}</strong>
            </div>
          </div>
          <i className="registration r-tl" />
          <i className="registration r-tr" />
          <i className="registration r-br" />
          <i className="registration r-bl" />
        </div>
        <div className="phase-tabs" aria-label="Production stages">
          {phases.map((p, i) => (
            <button
              key={p.label}
              aria-pressed={active === i}
              onClick={() => choose(i)}
            >
              <span className="phase-dot" />
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero({ open }) {
  const outer = useRef(null),
    art = useRef(null),
    paintRef = useRef(null),
    activeRef = useRef(0),
    progress = useRef(0),
    [active, setActive] = useState(0);
  useLayoutEffect(() => {
    const el = art.current,
      q = (s) => el.querySelector(s);
    const rig = q(".tap-rig"),
      lever = q(".tap-lever"),
      stream = q(".stream"),
      machine = q(".machine-rig"),
      bag = q(".bag-rig"),
      lamp = q(".chamber-lit"),
      leader = q(".leader");
    const cubes = [...el.querySelectorAll(".forming-cube")];
    const paint = (p) => {
      progress.current = p;
      const f = ramp(p, 0.285, 0.455),
        b = ramp(p, 0.68, 0.82),
        tapX = 193 + 53 * f,
        tapY = 7 - 22 * f,
        s = 1 - 0.57 * f;
      const tapOpacity = 1 - ramp(p, 0.53, 0.66);
      rig.setAttribute(
        "transform",
        "translate(" + tapX + " " + tapY + ") scale(" + s + ")",
      );
      rig.setAttribute("opacity", String(tapOpacity));
      lever.setAttribute(
        "transform",
        "rotate(" + -29 * ramp(p, 0, 0.18) + " 122.3 216.4)",
      );
      const pourX = tapX + 203.35 * s,
        pourY = tapY + 142.32 * s,
        streamEnd = (197 + 132 * ramp(p, 0, 0.19)) * (1 - f) + 91 * f;
      stream.setAttribute(
        "transform",
        "translate(" +
          pourX +
          " " +
          pourY +
          ") scale(" +
          (1 - 0.58 * f) +
          " " +
          Math.max(0, streamEnd - pourY) / 100 +
          ")",
      );
      stream.setAttribute(
        "opacity",
        String((0.78 + 0.2 * ramp(p, 0, 0.18)) * tapOpacity),
      );
      const mx = 230,
        my = 96 + 160 * (1 - f) - 245 * b;
      machine.setAttribute(
        "transform",
        "translate(" + mx + " " + my + ") scale(.9)",
      );
      machine.setAttribute("opacity", String(f * (1 - b)));
      lamp.setAttribute("opacity", String(0.22 * ramp(p, 0.42, 0.67)));
      cubes.forEach((c, i) =>
        c.setAttribute(
          "opacity",
          String(ramp(p, 0.4 + i * 0.016, 0.46 + i * 0.016)),
        ),
      );
      bag.setAttribute("opacity", String(b));
      bag.setAttribute("transform", "translate(0 " + (1 - b) * 86 + ")");
      leader.setAttribute(
        "opacity",
        String(1 - Math.min(1, Math.abs(f - 0.5) < 0.5 ? 4 * f * (1 - f) : 0)),
      );
      const phase = p < 0.35 ? 0 : p < 0.7 ? 1 : 2;
      if (phase !== activeRef.current) {
        activeRef.current = phase;
        setActive(phase);
      }
    };
    paintRef.current = paint;
    const stage = outer.current.querySelector(".hero-stage");
    const measure = () => {
      stage.style.setProperty(
        "--stage-offset",
        Math.max(0, stage.offsetHeight - window.innerHeight) + "px",
      );
    };
    measure();
    const resize = new ResizeObserver(() => {
      measure();
      ScrollTrigger.refresh();
    });
    resize.observe(stage);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const state = { p: 0 };
      const anim = gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: () => paint(state.p),
        scrollTrigger: {
          trigger: outer.current,
          start: () =>
            "top -" +
            Math.max(0, stage.offsetHeight - window.innerHeight) +
            "px",
          end: "bottom bottom",
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        anim.scrollTrigger?.kill();
        anim.kill();
      };
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      paint(0);
    });
    paint(0);
    return () => {
      resize.disconnect();
      mm.revert();
      paintRef.current = null;
    };
  }, []);
  const choose = (i) => {
    const pos = [0, 0.55, 0.94][i];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paintRef.current?.(pos);
      return;
    }
    const start = outer.current.offsetTop,
      span = outer.current.offsetHeight - window.innerHeight;
    const offset = Math.max(
      0,
      outer.current.firstElementChild.offsetHeight - window.innerHeight,
    );
    window.scrollTo({
      top: start + (pos === 0 ? 0 : offset + (span - offset) * pos),
      behavior: "smooth",
    });
  };
  return (
    <section
      className="hero-scroll"
      ref={outer}
      aria-label="Ice production showcase"
    >
      <div className="hero-stage">
        <div className="wrap hero-content">
          <div className="hero-copy">
            <div className="location-badge">
              <MapPin size={13} strokeWidth={2.3} />
              Proudly Gauteng
            </div>
            <h1>
              Pure Ice.
              <br />
              Perfect Chill.
              <br />
              <em>Reliable Supply.</em>
            </h1>
            <p>
              Purified, slow-melting ice for homes, events and businesses. Made
              in Johannesburg. Delivered across Gauteng.
            </p>
            <div className="hero-actions">
              <OrderButton open={open} />
              <a className="btn secondary" href="#bulk/quote">
                <ClipboardList size={17} /> Request Bulk Quote
              </a>
            </div>
            <button
              className="scroll-cue"
              onClick={() => choose(active === 2 ? 0 : active + 1)}
            >
              <Mouse size={16} />
              <span>Explore the production process</span>
              <i />
            </button>
          </div>
          <ProcessBoard active={active} choose={choose} art={art} />
        </div>
        <ValueStrip />
      </div>
    </section>
  );
}
