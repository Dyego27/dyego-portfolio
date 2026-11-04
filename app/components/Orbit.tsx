// Each strand wraps around the same twisted ring at a different phase.
function strand(index: number) {
  const points = [];
  for (let step = 0; step <= 150; step++) {
    const angle = 2 * Math.PI * step / 150;
    const twist = 3 * angle + 2 * Math.PI * index / 52;
    const radius = 118 + 40 * Math.cos(twist) + 15 * Math.cos(3 * angle);
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle) * 0.73 + 38 * Math.sin(twist);
    points.push(`${step ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ") + "Z";
}

export default function Orbit() {
  return (
    <figure className="orbit-panel" aria-label="Escultura digital de um anel em movimento">
      <div className="orbit-caption"><span>FIG. 01</span><span>ESTUDO DE FORMA</span></div>
      <svg aria-hidden="true" viewBox="-202 -167 404 334" className="orbit-art">
        <defs><linearGradient id="spectrum" x1="0" x2="1" y1="0" y2=".8" gradientUnits="objectBoundingBox">
          <stop stopColor="#67edfd"/><stop offset=".37" stopColor="#859cff"/><stop offset=".72" stopColor="#bf82ff"/><stop offset="1" stopColor="#ffb0e4"/>
        </linearGradient></defs>
        <g className="orbit-lines" fill="none" stroke="url(#spectrum)" strokeWidth="0.85">
          {Array.from({ length: 52 }, (_, index) => <path key={index} d={strand(index)} />)}
        </g>
      </svg>
      <figcaption className="orbit-caption"><span className="orbit-status">RENDER AO VIVO</span><span>DL — 001</span></figcaption>
    </figure>
  );
}
