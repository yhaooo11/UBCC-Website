export default function Overlay({ title, lines, buttonLabel, onStart }) {
  return (
    <div className="overlay">
      <div className="card">
        <h1>{title}</h1>
        {lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
        <button className="start-btn" onClick={onStart} autoFocus>
          {buttonLabel}
        </button>
        <p className="hint">or press Space</p>
      </div>
    </div>
  );
}
