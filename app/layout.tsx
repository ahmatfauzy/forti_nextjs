import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// NOTE: Masukkan tittle dan description untuk memudahkan SEO dan juga untuk menampilkan informasi yang benar. 
// Jangan lupa untuk mengganti title dan description sesuai dengan isi website kamu.
export const metadata: Metadata = {
  title: "CV Ahmat Fauzi",
  description: "Curriculum Vitae of Ahmat Fauzi, a Software Engineer with experience in web development and software engineering. This website serves as an online portfolio showcasing Ahmat's skills, projects, and contact information.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        {children}
      </body>
    </html>
  );
}
