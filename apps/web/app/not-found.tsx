import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap" style={{ paddingBlock: "clamp(70px,14vw,150px)" }}>
      <p className="kicker"><span className="live" />404</p>
      <h1 className="pagetitle">OFFSIDE</h1>
      <div className="rule" />
      <p className="lede">That page isn&apos;t part of this competition.</p>
      <div className="ctas">
        <Link className="btn btn-p" href="/">Back to the homepage</Link>
        <Link className="btn btn-g" href="/clubs">All 36 clubs</Link>
      </div>
    </main>
  );
}
