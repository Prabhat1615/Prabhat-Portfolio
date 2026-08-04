import { GoogleTagManager } from "@next/third-parties/google";
import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import BackgroundMesh from "./components/helper/background-mesh";
import "./css/card.scss";
import "./css/globals.scss";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Prabhat Kumar - Full Stack Developer",
  description:
    "This is the portfolio of Prabhat Kumar. I am a full stack developer with a passion for technology and programming. I love to learn new things and I am always open to collaborating with others. I am a quick learner and I am always looking for new challenges.",
  icons: {
    icon: '/prabhat-favicon-circle.png',
    shortcut: '/prabhat-favicon-circle.png',
    apple: '/prabhat-favicon-circle.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/prabhat-favicon-circle.png" />
        <link rel="shortcut icon" href="/prabhat-favicon-circle.png" />
        <link rel="apple-touch-icon" href="/prabhat-favicon-circle.png" />
        <style>{`
          link[rel="icon"] {
            border-radius: 50%;
          }
        `}</style>
      </head>
      <body className={`${inter.className} bg-[#0d1224] relative selection:bg-[#16f2b3] selection:text-[#0d1224]`}>
        <BackgroundMesh />
        <ToastContainer />
        <main className="min-h-screen relative mx-auto px-4 sm:px-8 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
          <Navbar />
          {children}
          <ScrollToTop />
        </main>
        <Footer />
      </body>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
    </html>
  );
}
