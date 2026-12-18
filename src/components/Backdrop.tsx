export default function Backdrop() {
  return (
    <>
      <div className="nebula" aria-hidden />
      <div
        className="orb h-72 w-72 bg-coral/25"
        style={{ top: "6%", left: "-5%" }}
        aria-hidden
      />
      <div
        className="orb h-96 w-96 bg-violet-glow/25"
        style={{ top: "40%", right: "-8%", animationDelay: "-5s" }}
        aria-hidden
      />
      <div
        className="orb h-64 w-64 bg-amber-glow/15"
        style={{ bottom: "-4%", left: "30%", animationDelay: "-9s" }}
        aria-hidden
      />
    </>
  );
}
