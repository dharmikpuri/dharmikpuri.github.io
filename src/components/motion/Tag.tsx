import { cn } from "@/lib/utils";
import Scramble from "./Scramble";

/** Section marker: ember tick + mono label that decodes into place. */
export default function Tag({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn("tag", className)}>
      <Scramble text={children} />
    </span>
  );
}
