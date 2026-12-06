export function NotebookLines() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(33, 37, 41, 0.38) 2px, transparent 2px), linear-gradient(to bottom, rgba(33, 37, 41, 0.32) 2px, transparent 2px)",
          backgroundSize: "160px 160px, 160px 160px",
          backgroundPosition: "0 0, 0 0",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-65"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, transparent 31px, rgba(19, 77, 143, 0.12) 32px), linear-gradient(to right, rgba(191, 47, 47, 0.18) 72px, transparent 72px)",
          backgroundSize: "100% 32px, 100% 100%",
        }}
      />
    </>
  );
}
