import Link from 'next/link';

export default function Home() {
  return <main className="home">
    <div className="home-content">
      <h1>De Wensboom <span>2026</span></h1>
      <p>Een kleine wens. Een groot gebaar.</p>
      <nav aria-label="Locatie kiezen">
        <Link className="button" href="/fontys">Fontys Paramedisch</Link>
        <Link className="button" href="/klokhuis">OBS Het Klokhuis</Link>
      </nav>
    </div>
  </main>;
}
