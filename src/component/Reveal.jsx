import { FadeUp } from "./motion";

/**
 * Fades + slides children up the first time they scroll into view.
 * Kept as a thin wrapper around <FadeUp> so older call sites keep working.
 */
function Reveal({ children, delay = 0, className = "", as = "div" }) {
  return (
    <FadeUp delay={delay / 1000} className={className} as={as}>
      {children}
    </FadeUp>
  );
}

export default Reveal;
