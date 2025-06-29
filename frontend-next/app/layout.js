import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "../lib/authContext.js";
import ErrorBoundary from "../components/ErrorBoundary.js";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Reaching Roots Foundation - Rural Development Platform",
  description: "Empowering rural communities through technology-driven agricultural and entrepreneurial interventions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ErrorBoundary>
          <AuthProvider>
            <div className="min-h-screen bg-gray-50">
              {children}
            </div>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
