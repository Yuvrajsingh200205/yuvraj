import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { site } from "../config/site";
import Icon from "./Icon";
import "./Nav.css";

const links = [
  { href: "/#services", label: "Services", icon: "grid" },
  { href: "/work/", label: "Work", icon: "work" },
  { href: "/about/", label: "About", icon: "user" },
  { href: "/faq/", label: "FAQ", icon: "help" },
];
const tabs = [{ href: "/", label: "Home", icon: "home" }, ...links];

const withSlash = (p) => (p.endsWith("/") ? p : `${p}/`);

/** Marks the page you are on, ignoring links that point at a section. */
function isCurrent(href, path) {
  if (href.includes("#")) return false;
  if (href === "/") return path === "/";
  return path.startsWith(href);
}

/** True while the services section fills the middle of the screen. */
function useServicesInView() {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = document.getElementById("services");
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "-50% 0px -50% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return inView;
}

/** Desktop: one floating bar. Phones: logo bar on top, tab bar at the thumb. */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [path] = useState(() => withSlash(window.location.pathname));
  const onServices = useServicesInView();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeTab = onServices ? "/#services" : tabs.find((t) => isCurrent(t.href, path))?.href;

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="/" className="nav-brand" aria-current={path === "/" ? "page" : undefined}>
            <img src="/favicon.svg" alt="" width="34" height="34" />
            <span>{site.brand}</span>
          </a>

          <nav className="nav-links" aria-label="Main" onMouseLeave={() => setHovered(null)}>
            {links.map((l) => {
              const current = isCurrent(l.href, path);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={current ? "is-active" : ""}
                  aria-current={current ? "page" : undefined}
                  onMouseEnter={() => setHovered(l.href)}
                >
                  {hovered === l.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  {l.label}
                </a>
              );
            })}
          </nav>

          <a href="/contact/" className="btn btn-primary nav-cta">
            <span className="nav-cta-long">Start a project</span>
            <span className="nav-cta-short">Contact</span>
          </a>
        </div>
      </header>

      <nav className="tabbar" aria-label="Main">
        {tabs.map((t) => (
          <a
            key={t.href}
            href={t.href}
            className={t.href === activeTab ? "is-active" : ""}
            aria-current={isCurrent(t.href, path) ? "page" : undefined}
          >
            <span className="tab-icon">
              {t.href === activeTab && (
                <motion.span
                  layoutId="tab-pill"
                  className="tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <Icon name={t.icon} size={22} />
            </span>
            {t.label}
          </a>
        ))}
      </nav>
    </>
  );
}
