// Green for success, red for failure, neutral for everything else. Always has a text label.
const tones = { Success: "success", Failure: "failure", "Partial Failure": "failure" };

function StatusTag({ status }) {
  if (!status?.name) return null;
  const tone = tones[status.abbrev] || "neutral";
  return <span className={`status status--${tone}`}>{status.name}</span>;
}

export default StatusTag;
