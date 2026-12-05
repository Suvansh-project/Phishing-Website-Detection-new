import { useState } from 'react';
import { ShieldCheck, ShieldAlert, AlertTriangle, Loader2 } from 'lucide-react';
import { scanWebsite } from './api';
import './App.css';

function normalizePrediction(data) {
  const raw = String(
    data?.prediction ?? data?.result ?? data?.label ?? data?.status ?? ''
  ).toLowerCase();

  const confidence = data?.confidence ?? data?.probability ?? data?.score ?? null;

  const isPhishing =
    raw.includes('phish') ||
    raw.includes('malicious') ||
    raw.includes('fraud') ||
    raw.includes('bad') ||
    raw === '1' ||
    raw === 'true';

  return { isPhishing, raw, confidence };
}

function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!url.trim() || loading) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await scanWebsite(url.trim());
      setResult(normalizePrediction(data));
    } catch (err) {
      setError(
        'Could not reach the detection server. Make sure your Python backend is running.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <nav className="navbar">
        <a href="#home" className="brand">
          <ShieldCheck size={20} strokeWidth={2.2} />
          <span>Phishing Website Detection System</span>
        </a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <main className="container" id="home">
        <h1>Phishing Website Detection</h1>
        <p className="subtitle">
          Check whether a website is legitimate or potentially malicious.
        </p>

        <form className="scan-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter a website URL, e.g. https://example.com"
            aria-label="Website URL"
          />
          <button type="submit" disabled={loading || !url.trim()}>
            {loading ? (
              <>
                <Loader2 size={16} className="spin" /> Scanning...
              </>
            ) : (
              'Scan Website'
            )}
          </button>
        </form>

        {loading && (
          <div className="loading-card" role="status">
            <Loader2 size={18} className="spin" />
            <span>Checking the URL with the detection model...</span>
          </div>
        )}

        {error && (
          <div className="result-card error-card">
            <AlertTriangle size={28} />
            <div>
              <h3>Scan failed</h3>
              <p>{error}</p>
            </div>
          </div>
        )}

        {result && !error && (
          <div className={'result-card ' + (result.isPhishing ? 'phishing' : 'legit')}>
            {result.isPhishing ? <ShieldAlert size={30} /> : <ShieldCheck size={30} />}
            <div>
              <h3>{result.isPhishing ? 'Potential phishing website' : 'Legitimate website'}</h3>
              <p>
                {result.isPhishing
                  ? 'This URL shows signs associated with phishing. Proceed with caution.'
                  : 'No strong signs of phishing were found for this URL.'}
              </p>
              {result.confidence !== null && result.confidence !== undefined && (
                <p className="confidence">
                  Model confidence: {Math.round(Number(result.confidence) * 100)}%
                </p>
              )}
            </div>
          </div>
        )}

        <section className="about" id="about">
          <h2>About</h2>
          <p>
            Phishing is a type of online fraud in which attackers create websites that
            imitate trusted ones — banks, email providers, shopping sites — to trick
            people into entering passwords, card numbers or other sensitive details.
          </p>
          <p>
            This system uses a machine learning model that examines the characteristics
            of a submitted URL and classifies the site as legitimate or a potential
            phishing attempt, helping you verify a link before you trust it.
          </p>
        </section>
      </main>

      <footer className="footer">
        College AI/ML Project — Phishing Website Detection System
      </footer>
    </div>
  );
}

export default App;
