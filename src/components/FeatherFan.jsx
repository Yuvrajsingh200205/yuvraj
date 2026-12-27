import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { featured, categories } from "../data/projects";
import Icon from "./Icon";

const N = featured.length;
const START = featured.findIndex((p) => p.id === "schotest");

/** Shortest way round from the open project to this one: -2 … 2. */
function offset(i, active) {
  const d = (i - active + N) % N;
  return d > N / 2 ? d - N : d;
}

/**
 * The featured projects, spread like a peacock's tail.
 * Picking a card brings it to the centre; the caption links to the live site.
 */
export default function FeatherFan() {
  const [active, setActive] = useState(START);
  const [spread, setSpread] = useState(false);
  const project = featured[active];

  useEffect(() => {
    const t = setTimeout(() => setSpread(true), 450);
    return () => clearTimeout(t);
  }, []);

  const step = (n) => setActive((a) => (a + n + N) % N);

  return (
    <div className="fan" role="group" aria-label="Featured projects">
      <div className="fan-stage">
        {featured.map((p, i) => {
          const d = offset(i, active);
          const far = Math.abs(d);
          const k = spread ? 1 : 0;
          return (
            <motion.button
              key={p.id}
              type="button"
              className="fan-card"
              aria-label={`Show ${p.title}`}
              aria-pressed={d === 0}
              onClick={() => setActive(i)}
              style={{ zIndex: 10 - far }}
              initial={{ opacity: 0, y: 120 }}
              animate={{
                opacity: 1,
                x: `${d * 34 * k}%`,
                y: far * far * 14 * k,
                rotate: d * 7 * k,
                scale: 1 - far * 0.09 * k,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 20, mass: 0.9 }}
            >
              <img src={p.image} alt="" width="1600" height="890" draggable="false" />
              <span className="fan-shade" style={{ opacity: far * 0.22 }} />
            </motion.button>
          );
        })}
      </div>

      <div className="fan-bar">
        <button type="button" onClick={() => step(-1)} aria-label="Previous project">
          <Icon name="back" size={20} />
        </button>
        <div className="fan-caption" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.a
              key={project.id}
              href={project.live}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <strong>
                {project.title}
                <Icon name="external" size={16} />
              </strong>
              <span>{categories[project.category]}, open the live site</span>
            </motion.a>
          </AnimatePresence>
        </div>
        <button type="button" onClick={() => step(1)} aria-label="Next project">
          <Icon name="arrow" size={20} />
        </button>
      </div>
    </div>
  );
}
