import { FiCheck } from "react-icons/fi";

// One labelled bar. Without a `pct` it shows a text state instead
// (used for Testing).
function ProgressBar({ label, pct, text, compact = false }) {
  const hasPct = typeof pct === "number";
  const done = hasPct && pct >= 100;

  return (
    <div className={compact ? "progress progress--compact" : "progress"}>
      <div className="progress__head">
        <span className="progress__label">{label}</span>
        <span className="progress__value">
          {done && <FiCheck aria-hidden="true" />}
          {hasPct ? `${pct}%` : text}
        </span>
      </div>
      {hasPct && (
        <div
          className={done ? "progress__track progress__track--done" : "progress__track"}
          role="progressbar"
          aria-label={label}
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span className="progress__fill" style={{ width: `${pct}%` }} />
        </div>
      )}
    </div>
  );
}

export default ProgressBar;
