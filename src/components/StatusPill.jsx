import { statusLabels } from "../data/site";

function StatusPill({ status }) {
  return <span className={`pill pill--${status}`}>{statusLabels[status] ?? status}</span>;
}

export default StatusPill;
