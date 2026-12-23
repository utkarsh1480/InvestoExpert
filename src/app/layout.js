import "@fontsource/poppins/latin-300.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-700.css";
import "./globals.css";

export const metadata = {
  title: "InvestoXpert | Real Estate Partner",
  description: "Explore properties to buy or rent across India with InvestoXpert.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
