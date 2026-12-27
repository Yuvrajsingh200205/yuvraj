import { motion } from "framer-motion";
import FeatherFan from "./FeatherFan";
import "./Hero.css";

const ease = [0.22, 1, 0.36, 1];
const lines = ["Your business,", "properly online."];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-copy">
        <h1>
          {lines.map((line, i) => (
            <span className="hero-line" key={line}>
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.05 + i * 0.1, duration: 0.9, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="hero-side"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease }}
        >
          <p>
            Websites, CRMs and web apps for schools, shops, studios and service companies.
            Designed and built in Delhi NCR.
          </p>
          <div className="hero-actions">
            <a href="/contact/" className="btn btn-primary">
              Start a project
            </a>
            <a href="/work/" className="btn hero-ghost">
              See the work
            </a>
          </div>
        </motion.div>
      </div>
      <FeatherFan />
    </section>
  );
}
