import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { layers } from "../data/layers";
import { useMediaQuery } from "../hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const placements = ["c0", "c1", "c2", "c3"];

export default function LayerStack() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 901px)");
  const canPin = useMediaQuery("(min-width: 901px) and (min-height: 700px)");
  const scrollRef = useRef<HTMLDivElement>(null);
  const manualUntil = useRef(0);

  const pick = (index: number) => {
    manualUntil.current = performance.now() + 1500;
    setActive(index);
  };

  useGSAP(
    () => {
      if (!canPin || reduce || !scrollRef.current) {
        return;
      }

      const trigger = ScrollTrigger.create({
        trigger: scrollRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (performance.now() < manualUntil.current) {
            return;
          }

          const next = Math.min(
            layers.length - 1,
            Math.floor(self.progress * layers.length)
          );
          setActive(next);
        },
        onLeaveBack: () => setActive(0),
        onLeave: () => setActive(layers.length - 1),
      });

      return () => trigger.kill();
    },
    {
      scope: scrollRef,
      dependencies: [canPin, reduce],
      revertOnUpdate: true,
    }
  );

  return (
    <section id="layers" aria-label="Stack by layer" className="layers">
      <div className="wrap layers-scroll" ref={scrollRef}>
        <div className="layers-sticky">
          <div className="explode">
            <div className="stage" aria-hidden="true">
              {layers.map((layer, index) => {
                const on = index === active;

                return (
                  <motion.div
                    key={layer.name}
                    className="plate"
                    style={{ top: index * 134, zIndex: layers.length - index }}
                    initial={reduce ? false : { y: (1.5 - index) * 104 }}
                    animate={{ y: 0 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { duration: 1.3, delay: 0.35, ease: [0.7, 0, 0.2, 1] }
                    }
                  >
                    <div
                      className="float"
                      style={{ animationDelay: `${index * -0.5}s` }}
                    >
                      <motion.div
                        className={`slab${on ? " is-active" : ""}`}
                        style={{
                          gridTemplateColumns: layer.cols,
                          gridTemplateRows: layer.rows,
                        }}
                        animate={{
                          y: on ? -14 : 0,
                          rotateX: 58,
                          rotateZ: -45,
                        }}
                        transition={
                          reduce
                            ? { duration: 0 }
                            : {
                                duration: 0.45,
                                ease: [0.2, 0.8, 0.2, 1],
                              }
                        }
                      >
                        {layer.cells.map((cell, cellIndex) => (
                          <i
                            key={`${layer.name}-${cellIndex}`}
                            style={{ gridColumn: cell }}
                          />
                        ))}
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {layers.map((layer, index) => {
              const on = index === active;
              const content = (
                <>
                  <span className="lead">{on && !reduce && <i />}</span>
                  <span className="ctext">
                    <span className="num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="layer-name">{layer.name}</span>
                    <span className="layer-tools">{layer.tools}</span>
                    <span className="mtext">{layer.text}</span>
                  </span>
                </>
              );

              return isDesktop ? (
                <button
                  key={layer.name}
                  type="button"
                  className={`callout ${placements[index]}${on ? " is-active" : ""}`}
                  aria-pressed={on}
                  onMouseEnter={() => pick(index)}
                  onFocus={() => pick(index)}
                  onClick={() => pick(index)}
                >
                  {content}
                </button>
              ) : (
                <div
                  key={layer.name}
                  className={`callout ${placements[index]}`}
                >
                  {content}
                </div>
              );
            })}
          </div>

          <div className="current-slot" aria-live="polite">
            {reduce ? (
              <p className="current">{layers[active].text}</p>
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={active}
                  className="current"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  {layers[active].text}
                </motion.p>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
