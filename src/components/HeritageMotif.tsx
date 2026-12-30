type MotifKind = "lotus" | "lamp" | "bell";

export function HeritageMotif({ kind = "lotus", className = "" }: { kind?: MotifKind; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return <svg className={className} viewBox="0 0 120 42" aria-hidden="true">
    {kind === "lotus" && <g {...common}>
      <path d="M60 33c-4-11-4-20 0-28 4 8 4 17 0 28ZM56 33C47 20 39 16 29 17c5 10 14 15 27 18ZM64 33c9-13 17-17 27-16-5 10-14 15-27 18ZM52 34C40 28 31 27 21 31c10 7 20 8 32 6ZM68 34c12-6 21-7 31-3-10 7-20 8-32 6ZM18 38h84" />
      <path d="M7 38h7m88 0h7" />
    </g>}
    {kind === "lamp" && <g {...common}>
      <path d="M23 27c9 0 13-5 17-10 4 5 8 10 17 10-2 7-7 10-17 10s-15-3-17-10ZM31 38h18M40 17c-5-6 4-8 1-14 9 7 8 12 3 16" />
      <path d="M67 35h38M75 32c0-6 5-9 10-11 5 2 10 5 10 11M85 21v-4m-5 4-3-4m13 4 3-4" />
    </g>}
    {kind === "bell" && <g {...common}>
      <path d="M38 31c5-4 5-8 5-14 0-10 7-15 17-15s17 5 17 15c0 6 0 10 5 14l4 4H34l4-4ZM48 39h24M55 35c0 5 10 5 10 0M32 13c-4 2-6 5-7 9m63-9c4 2 6 5 7 9" />
    </g>}
  </svg>;
}
