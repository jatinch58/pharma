import { useInView, useCountUp } from "./hooks.js";

// Animated number that counts up when scrolled into view.
// Inline reset so theme rules like ".stat span" (meant for the caption) don't shrink the number.
const reset = { font: "inherit", color: "inherit", padding: 0, margin: 0, opacity: 1, letterSpacing: "inherit", textTransform: "inherit", background: "none", display: "inline" };

export default function CountNum({ n, suffix = "" }) {
  const [ref, seen] = useInView();
  const v = useCountUp(n, seen);
  return <span ref={ref} style={reset}>{v}{v === n ? suffix : ""}</span>;
}
