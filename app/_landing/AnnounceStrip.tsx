/** Ashoka Chakra: rim, hub and 24 spokes. */
function Chakra() {
  return (
    <svg className="sdp-announce-chakra" viewBox="0 0 24 24" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      {Array.from({ length: 24 }, (_, i) => (
        <line
          key={i}
          x1="12"
          y1="12"
          x2="12"
          y2="1.8"
          stroke="currentColor"
          strokeWidth=".7"
          transform={`rotate(${i * 15} 12 12)`}
        />
      ))}
    </svg>
  );
}

/** BEAT 0a · announcement strip (page chrome): Dinesh's mission line. */
export function AnnounceStrip() {
  return (
    <div className="sdp-announce" role="note">
      <span className="sdp-announce-label">
        <span className="sdp-announce-lead">
          <Chakra />
          1 Nation. 1 Mission.
        </span>{' '}
        <b className="sdp-announce-name">Diabetes Mukkt Bharat.</b>
      </span>
    </div>
  );
}
