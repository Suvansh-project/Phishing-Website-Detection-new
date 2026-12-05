export default function About() {
  return (
    <section id="about" className="about">
      <h2>About Phishing Detection</h2>
      <p>
        Phishing websites imitate trusted services to steal passwords, banking
        details, and personal information. This system uses a machine learning
        model trained on features extracted from URLs, such as length, special
        characters, subdomains, and suspicious patterns, to classify a website
        as legitimate or potentially malicious.
      </p>
      <p className="note">
        Results are predictions and should be used alongside safe browsing
        practices.
      </p>
    </section>
  );
}
