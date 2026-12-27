import { motion } from "framer-motion";
import { crmShowcase } from "../data/projects";
import Icon from "./Icon";
import "./Services.css";

const services = [
  {
    id: "websites",
    title: "Websites",
    line: "A fast, clear site that turns visitors into enquiries.",
    detail:
      "For schools, studios, agencies and local businesses. I plan the pages around the questions your customers ask, then build a site you can update without calling me.",
    includes: [
      "Page plan and copy structure",
      "Custom design, not a theme",
      "Mobile-first build, tested on real phones",
      "SEO basics, analytics and contact forms",
      "Hosting setup and domain connection",
    ],
    stack: "React, Next.js, Tailwind CSS",
    seen: [
      { label: "Schotest Public School", href: "https://school-template-11jv.vercel.app/" },
      { label: "King's College International", href: "https://king-s-codebase.vercel.app/" },
      { label: "Wedding Photo Planet", href: "https://wpp-site-tau.vercel.app/" },
    ],
  },
  {
    id: "crm",
    title: "CRMs & dashboards",
    line: "Replace the spreadsheets and WhatsApp threads your team juggles.",
    detail:
      "A system built around how your business already works: leads, projects, invoices, stock, staff. Each person sees what they need, and you see everything.",
    includes: [
      "Workflow mapping with your team",
      "Role-based logins and permissions",
      "Dashboards, filters and PDF exports",
      "Invoices, payroll, inventory or any module you need",
      "Data import from your existing sheets",
    ],
    stack: "React, Node.js, PostgreSQL / MongoDB",
    seen: [
      { label: "Yowflow studio CRM", href: "https://yowflowcrm.vercel.app/" },
      { label: "SUH Tech admin panel", href: "https://admin-suh-tech.vercel.app/login" },
      { label: "Construction CRM (code)", href: "https://github.com/Yuvrajsingh200205/crm-project" },
    ],
  },
  {
    id: "shopify",
    title: "Shopify stores",
    line: "Sell online with a store that looks like your brand.",
    detail:
      "Custom Shopify themes and changes in Liquid: product pages, gift builders, collections and checkout tweaks for stores that have outgrown a stock theme.",
    includes: [
      "Custom theme or changes to your current one",
      "Product, collection and landing pages",
      "Speed and mobile fixes",
      "App setup and payment configuration",
    ],
    stack: "Shopify, Liquid, JavaScript",
    seen: [],
  },
  {
    id: "apps",
    title: "Custom web apps",
    line: "When your idea doesn't fit a template.",
    detail:
      "Ordering apps, chat, booking, AI tools, realtime dashboards. I take it from a rough idea to something people can log into and use.",
    includes: [
      "Scope and first version in weeks, not months",
      "Auth, payments and email built in",
      "Realtime features with WebSockets",
      "AI features through APIs such as OpenAI or RapidAPI",
      "Deployment and monitoring",
    ],
    stack: "React, Next.js, NestJS, Express, Socket.IO",
    seen: [
      { label: "Flavoro food ordering", href: "https://food-web-seven-alpha.vercel.app/" },
      { label: "Realtime chat (code)", href: "https://github.com/Yuvrajsingh200205/chat-box" },
      { label: "AutoApply AI (code)", href: "https://github.com/Yuvrajsingh200205/autoapply-ai" },
    ],
  },
];

/** What sits at the top of each card: real screens, or the real module list. */
const visuals = {
  websites: (
    <div className="svc-shots">
      <img src="/work/kings-college.webp" alt="King's College International website" loading="lazy" />
      <img src="/work/schotest.webp" alt="Schotest Public School website" loading="lazy" />
    </div>
  ),
  crm: (
    <ul className="svc-modules" aria-label="Modules from the construction CRM">
      {crmShowcase.groups
        .flatMap((g) => g.modules.slice(0, 3))
        .map((m) => (
          <li key={m}>{m}</li>
        ))}
    </ul>
  ),
  apps: (
    <div className="svc-shot">
      <img src="/work/flavoro.webp" alt="Flavoro food ordering app" loading="lazy" />
    </div>
  ),
};

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="section-head">
          <h2>What I can build for you</h2>
          <p>Four kinds of work, with links to the ones you can open and try.</p>
        </div>

        <div className="svc-grid">
          {services.map((s) => (
            <motion.article
              key={s.id}
              className={`svc svc-${s.id}`}
              initial={{ y: 36 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {visuals[s.id]}
              <div className="svc-body">
                <div className="svc-copy">
                  <h3>{s.title}</h3>
                  <p className="svc-line">{s.line}</p>
                  <p>{s.detail}</p>
                </div>
                <ul className="svc-includes">
                  {s.includes.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {s.seen.length > 0 && (
                <div className="svc-seen">
                  {s.seen.map((x) => (
                    <a key={x.href} href={x.href} target="_blank" rel="noreferrer">
                      {x.label}
                      <Icon name="external" size={14} />
                    </a>
                  ))}
                </div>
              )}
              <p className="svc-stack">Built with {s.stack}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
