import { ShieldCheck, TriangleAlert, LoaderCircle, CircleX } from "lucide-react";

function formatConfidence(value) {
  const num = Number(value);
  if (Number.isNaN(num)) return String(value);
  return num <= 1 ? `${(num * 100).toFixed(1)}%` : `${num.toFixed(1)}%`;
}

export default function ResultCard({ status, result, error, url }) {
  if (status === "idle") return null;

  if (status === "loading") {
    return (
      <div className="result-card" role="status" aria-live="polite">
        <LoaderCircle className="spin icon-muted" size={28} aria-hidden="true" />
        <div>
          <p className="result-title">Scanning website...</p>
          <p className="result-url">{url}</p>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="result-card result-error" role="alert">
        <CircleX className="icon-danger" size={28} aria-hidden="true" />
        <div>
          <p className="result-title">Could not complete scan</p>
          <p className="result-detail">{error}</p>
        </div>
      </div>
    );
  }

  const { isPhishing, prediction, confidence } = result;

  return (
    <div
      className={`result-card ${isPhishing ? "result-danger" : "result-safe"}`}
      role="status"
      aria-live="polite"
    >
      {isPhishing ? (
        <TriangleAlert className="icon-danger" size={32} aria-hidden="true" />
      ) : (
        <ShieldCheck className="icon-safe" size={32} aria-hidden="true" />
      )}
      <div className="result-body">
        <p className="result-title">
          {isPhishing ? "Potential Phishing Website" : "Legitimate Website"}
        </p>
        <p className="result-url">{url}</p>
        <dl className="result-meta">
          <div>
            <dt>Model prediction</dt>
            <dd>{prediction}</dd>
          </div>
          {confidence !== null && (
            <div>
              <dt>Confidence</dt>
              <dd>{formatConfidence(confidence)}</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}
