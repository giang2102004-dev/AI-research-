import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap page-hero">
      <h1>Page not found</h1>
      <p className="lede">This page does not exist. Try the scenario model or the GreenCompute scorer.</p>
      <div className="btn-row">
        <Link className="btn" href="/">
          Home
        </Link>
        <Link className="btn ghost" href="/model/">
          Scenario model
        </Link>
      </div>
    </div>
  );
}
