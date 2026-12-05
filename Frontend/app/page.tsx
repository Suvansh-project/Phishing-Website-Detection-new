import Navbar from "@/components/navbar";
import Scanner from "@/components/scanner";
import About from "@/components/about";

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Scanner />
        <About />
      </main>
      <footer className="footer">
        Phishing Website Detection System &middot; AI/ML College Project
      </footer>
    </>
  );
}
