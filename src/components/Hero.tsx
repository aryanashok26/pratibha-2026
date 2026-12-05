
import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Film,
  Sparkles,
} from "lucide-react";
import { soundEngine } from "../utils/sound";

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Mascot parallax movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 80,
    damping: 20,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 80,
    damping: 20,
  });

  const mascotX = useTransform(smoothX, [-1, 1], [-15, 15]);
  const mascotY = useTransform(smoothY, [-1, 1], [-12, 12]);

  function handleMouseMove(
    event: React.MouseEvent<HTMLElement>
  ) {
    if (shouldReduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();

    mouseX.set(
      ((event.clientX - rect.left) / rect.width - 0.5) * 2
    );

    mouseY.set(
      ((event.clientY - rect.top) / rect.height - 0.5) * 2
    );
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  function scrollToEvents() {
    soundEngine.playClick();

    document.getElementById("events")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }

  function scrollDown() {
    document.getElementById("events")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }

  const reveal = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#080808] text-white"
    >
      {/* BACKGROUND EFFECTS */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(0,229,255,0.10),transparent_45%)]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_60%,rgba(255,45,95,0.12),transparent_42%)]" />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,#080808_0%,transparent_35%,#080808_100%)]" />

        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* CINEMATIC DECORATION */}


      <div className="pointer-events-none absolute right-6 top-28 hidden text-right font-mono text-[9px] leading-5 tracking-[0.2em] text-white/30 md:block">
        <p>SYS.STATUS // ONLINE</p>
        <p>FORMAT // 35MM</p>
        <p>LOCATION // SJU</p>
      </div>

      {/* MAIN HERO */}

      <div className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-center px-5 pb-16 pt-28 sm:px-8 md:px-12 lg:px-20 lg:pb-20 lg:pt-32">
        <div className="grid items-center gap-2 lg:grid-cols-[1.05fr_0.95fr] lg:gap-0">

          {/* LEFT CONTENT */}

          <div className="relative z-20 order-1 max-w-3xl text-center lg:text-left">

            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="mb-5 flex items-center justify-center gap-3 lg:justify-start"
            >
              <span className="h-px w-8 bg-[#ff2d5f]" />

              <span className="font-mono text-[9px] font-semibold tracking-[0.35em] text-[#00e5ff] sm:text-[10px]">
                CYBERNETICS ASSOCIATION PRESENTS
              </span>

              <span className="h-px w-8 bg-[#00e5ff]" />
            </motion.div>

            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.12 }}
            >
              <p className="mb-1 font-mono text-[10px] tracking-[0.4em] text-white/40 sm:text-xs">
                THE BIGGEST CINEMATIC EXPERIENCE
              </p>

              <h1 className="font-display text-[clamp(4.1rem,11vw,9.5rem)] leading-[0.82] tracking-[-0.045em] text-white">
                PRATIBHA
              </h1>

              <div className="mt-3 flex items-center justify-center gap-3 lg:justify-start">
                <span className="h-px w-10 bg-[#ff2d5f] sm:w-16" />

                <span className="font-display text-[clamp(2.8rem,7vw,6rem)] leading-none text-transparent [-webkit-text-stroke:1px_#00e5ff]">
                  2026
                </span>

                <span className="h-px w-10 bg-[#00e5ff] sm:w-16" />
              </div>
            </motion.div>

            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.25 }}
              className="mx-auto mt-7 max-w-lg lg:mx-0"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.17em] text-white sm:text-base">
                Where cinema meets the future.
              </p>

              <p className="mt-3 text-xs leading-6 text-white/50 sm:text-sm sm:leading-7">
                Three experiences. Three stories. One unforgettable
                stage. Step into a world where creativity,
                technology and cinema collide.
              </p>
            </motion.div>

            {/* EVENT DETAILS */}

            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.35 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 font-mono text-[9px] tracking-[0.18em] text-white/45 lg:justify-start sm:text-[10px]"
            >
              <span className="flex items-center gap-2">
                <Film size={13} className="text-[#ff2d5f]" />
                CINEMATIC EXPERIENCE
              </span>

              <span className="hidden h-3 w-px bg-white/20 sm:block" />

              <span>ST. JOSEPH'S UNIVERSITY</span>
            </motion.div>

            {/* BUTTONS */}

            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.45 }}
              className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
            >
              <motion.button
                type="button"
                onClick={scrollToEvents}
                onMouseEnter={() => soundEngine.playHover()}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="group flex min-h-12 items-center justify-center gap-3 bg-[#ff2d5f] px-7 py-4 text-[10px] font-bold tracking-[0.2em] text-white transition-colors hover:bg-[#e51e50] sm:min-h-14"
              >
                EXPLORE THE EVENTS

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </motion.button>

              <motion.button
                type="button"
                onClick={scrollDown}
                onMouseEnter={() => soundEngine.playHover()}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex min-h-12 items-center justify-center gap-3 border border-white/20 px-7 py-4 text-[10px] font-bold tracking-[0.2em] text-white transition-colors hover:border-[#00e5ff] hover:text-[#00e5ff] sm:min-h-14"
              >
                DISCOVER MORE
                <ArrowDown size={14} />
              </motion.button>
            </motion.div>

            {/* POWERED BY */}

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 text-[9px] tracking-[0.2em] text-white/30"
            >
              POWERED BY{" "}
              <span className="font-bold text-white/65">
                CYBERNETICS ASSOCIATION
              </span>
            </motion.p>
          </div>

          {/* RIGHT MASCOT */}

          <div className="relative order-2 mx-auto flex w-full max-w-[440px] items-center justify-center lg:max-w-none">

            {/* GLOW */}

            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                    opacity: [0.35, 0.65, 0.35],
                    scale: [0.92, 1.08, 0.92],
                  }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00e5ff]/20 blur-[85px]"
            />

            <div className="pointer-events-none absolute left-[10%] top-[25%] h-24 w-24 rounded-full bg-[#ff2d5f]/20 blur-[65px]" />

            {/* MASCOT IMAGE */}

            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { x: mascotX, y: mascotY }
              }
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -12, 0] }
              }
              transition={{
                y: {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              className="relative z-10 w-full"
            >
              <img
                src="/posters/images/cybernetics-mascot.png"
                alt="Futuristic cinematic camera cyborg mascot"
                className="relative z-10 mx-auto w-full max-w-[390px] object-contain drop-shadow-[0_0_35px_rgba(0,229,255,0.17)] sm:max-w-[430px] lg:max-w-[560px]"
              />
            </motion.div>

            {/* CORNER LABEL */}

            <div className="absolute bottom-5 right-0 z-20 hidden items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-[#00e5ff]/70 sm:flex">
              <Sparkles size={12} />
              THE FUTURE IS NOW
            </div>
          </div>
        </div>

        {/* BOTTOM SCROLL INDICATOR */}

        <motion.button
          type="button"
          onClick={scrollDown}
          aria-label="Scroll to discover events"
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, 7, 0] }
          }
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 transition-colors hover:text-[#00e5ff] md:flex"
        >
          <span className="font-mono text-[8px] tracking-[0.35em]">
            SCROLL TO EXPLORE
          </span>

          <ArrowDown size={15} />
        </motion.button>

      </div>

      {/* BOTTOM FILM STRIP */}

      <div className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#ff2d5f] via-white/20 to-[#00e5ff]" />
    </section>
  );
};

export default Hero;
