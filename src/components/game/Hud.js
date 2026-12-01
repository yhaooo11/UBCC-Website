// little quickdraw icon, same colours as the in-game ones
function QuickdrawIcon() {
  return (
    <svg viewBox="-8 -2 16 44" className="qd-icon" aria-hidden="true">
      <ellipse cx="0" cy="6" rx="4" ry="6.5" fill="none" stroke="#3e3431" strokeWidth="4.5" />
      <ellipse cx="0" cy="6" rx="4" ry="6.5" fill="none" stroke="#c0c6cc" strokeWidth="2.2" />
      <rect x="-3.5" y="11" width="7" height="15" rx="3" fill="#fbaac8" stroke="#3e3431" strokeWidth="2" />
      <ellipse cx="0" cy="31" rx="5" ry="7.5" fill="none" stroke="#3e3431" strokeWidth="4.5" />
      <ellipse cx="0" cy="31" rx="5" ry="7.5" fill="none" stroke="#e0b84f" strokeWidth="2.2" />
    </svg>
  );
}

export default function Hud({ height, best, catches }) {
  return (
    <div className="hud">
      <div>
        <div className="hud-height">{height} m</div>
        <div className="hud-best">best {Math.max(best, height)} m</div>
      </div>
      <div className="hud-catches" aria-label={`${catches} quickdraws clipped`}>
        <QuickdrawIcon />
        <span>×{catches}</span>
      </div>
    </div>
  );
}
