import "./globals.css";

export const metadata = {
  metadataBase: new URL(
    "https://nikhil-gupta-latest-portfolio.vercel.app",
  ),
  title: "Nikhil Gupta | Business Analyst & AI/ML Portfolio",
  description:
    "Business analytics, data warehousing, and machine learning portfolio of Nikhil Gupta, based in Melbourne.",
  keywords: [
    "Nikhil Gupta",
    "Business Analyst",
    "Business Analytics",
    "Data Analyst",
    "Machine Learning",
    "Power BI",
    "SQL",
    "Melbourne",
  ],
  icons: {
    icon: "/logos/nikhil%20logo.png",
  },
  openGraph: {
    title: "Nikhil Gupta | Business Analyst & AI/ML Portfolio",
    description:
      "Turning complex data into decision-ready insights through analytics, data engineering, and machine learning.",
    type: "website",
    images: ["/images/nikhil-gupta.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
