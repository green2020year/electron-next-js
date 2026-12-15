import Script from 'next/script';
import Header from '../components/Header';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"
        strategy="afterInteractive"
      />

      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/css/materialize.min.css"
        rel="stylesheet"
      />
      <Header />
      <Component {...pageProps} />
    </>
  );
}