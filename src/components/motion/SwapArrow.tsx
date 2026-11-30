import { ArrowDownToLine, ArrowRight, ArrowUpRight } from "lucide-react";

const icons = { "up-right": ArrowUpRight, right: ArrowRight, down: ArrowDownToLine };

/** Icon that slides out and is replaced by a fresh copy on hover of the parent `.btn`. */
export default function SwapArrow({ dir = "up-right", size = 16 }: { dir?: keyof typeof icons; size?: number }) {
  const Icon = icons[dir];
  return (
    <span aria-hidden className={`swap swap-${dir}`} style={{ width: size, height: size }}>
      <Icon size={size} />
      <Icon size={size} />
    </span>
  );
}
