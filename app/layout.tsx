import type { Metadata } from "next";
import { Baloo_2, Poppins } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pink Bear Café | Your Cozy Brunch Spot in Abuja",
  description: "A fun, cozy breakfast & brunch café with playful, youthful vibes. Visit us at No. 141 Adetokunbo Ademola Crescent, Wuse 2, Abuja",
  keywords: "café, brunch, breakfast, bubble tea, coffee, Abuja, Nigeria",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${baloo.variable} ${poppins.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
