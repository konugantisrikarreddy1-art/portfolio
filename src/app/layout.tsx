import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ToastProvider } from "@/components/ToastProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Konuganti Srikar Reddy | Python Full Stack Developer & Machine Learning Engineer",
  description:
    "Developer portfolio of Konuganti Srikar Reddy, a Python Full Stack Developer & Machine Learning Engineer based in Hyderabad, India. Experienced in Django, DRF, React.js, and Keras computer vision pipelines.",
  keywords: [
    "Konuganti Srikar Reddy",
    "Python Full Stack Developer",
    "Machine Learning Engineer",
    "Django",
    "Django REST Framework",
    "React.js",
    "Keras",
    "Hyderabad",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 selection:bg-emerald-500/25 selection:text-emerald-100">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
