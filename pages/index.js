import Script from 'next/script';

export default function Home() {

  return (
    <>
      <Script
        src="https://code.jquery.com/jquery-3.7.1.min.js"
        strategy="afterInteractive"
      />

      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
        strategy="afterInteractive"
      />

      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />

      <div className="container mt-5">

        <h1>Electron + Next.js + CDN</h1>

        <button
          className="btn btn-primary"
          onClick={() => alert('Hello Electron!')}
        >
          Click Me
        </button>

      </div>
    </>
  );
}