import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** Brand mark: a survey-plot outline with a verification tick, plus the wordmark. */
export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  const [first, ...rest] = BRAND.name.split(" ");
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid size-8 place-items-center rounded-lg",
          dark ? "bg-on-forest text-primary-deep" : "bg-primary text-primary-foreground",
        )}
        aria-hidden
      >
        <svg
          viewBox="0 0 24 24"
          className="size-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" strokeLinejoin="round" />
          <path d="m8.5 12 2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span
        className={cn(
          "font-display text-xl font-semibold",
          dark ? "text-on-forest" : "text-foreground",
        )}
      >
        {first}
        {rest.length ? (
          <span
            className={cn("font-normal italic", dark ? "text-on-forest-muted" : "text-primary")}
          >
            {" "}
            {rest.join(" ")}
          </span>
        ) : null}
      </span>
    </span>
  );
}
