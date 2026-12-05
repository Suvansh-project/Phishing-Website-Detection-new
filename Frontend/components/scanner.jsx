"use client";

import { useState } from "react";
import { scanUrl } from "@/lib/api";
import ResultCard from "./result-card";

export default function Scanner() {
  const [url, setUrl] = useState("");
  const [scannedUrl, setScannedUrl] = useState("");
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;

    setScannedUrl(trimmed);
    setStatus("loading");
    setError("");
    setResult(null);

    try {
      const data = await scanUrl(trimmed);
      setResult(data);
      setStatus("success");
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Unable to reach the backend. Make sure your Python server is running and the API URL in lib/api.js is correct."
          : err.message
      );
      setStatus("error");
    }
  }

  return (
    <section id="home" className="scanner">
      <h1>Phishing Website Detection</h1>
      <p className="subtitle">
        Check whether a website is legitimate or potentially malicious.
      </p>

      <form className="scan-form" onSubmit={handleSubmit}>
        <label htmlFor="url-input" className="sr-only">
          Website URL
        </label>
        <input
          id="url-input"
          type="text"
          inputMode="url"
          autoComplete="off"
          spellCheck="false"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Scanning..." : "Scan Website"}
        </button>
      </form>

      <ResultCard status={status} result={result} error={error} url={scannedUrl} />
    </section>
  );
}
