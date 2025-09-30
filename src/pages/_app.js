import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'aos/dist/aos.css';

export default function App({ Component, pageProps }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Head>
        <title>Network Analyst Portfolio</title>
        <meta name="description" content="Professional Network Analyst Portfolio" />
        <link rel="icon" href="/favicon.ico" />
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" 
          crossOrigin="anonymous" 
          referrerPolicy="no-referrer" 
        />
      </Head>
      <Header />
      <main className="flex-grow-1">
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  );
}