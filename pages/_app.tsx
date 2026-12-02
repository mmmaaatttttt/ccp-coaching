import "styles/variables.css";
import "styles/globals.css";
import type { AppProps } from "next/app";
import { Nunito, Quicksand } from "next/font/google";
import Header from "common/components/header";
import Footer from "common/components/footer";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading"
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-body"
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={`app ${quicksand.variable} ${nunito.variable}`}>
      <Header />
      <main className="main">
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  );
}

export default MyApp;
