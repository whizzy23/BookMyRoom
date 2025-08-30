import { Inter } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
import AuthWrapper from "@/components/AuthWrapper";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "@/styles/global.css";

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: "BookMyRoom - Find Your Perfect Meeting Space",
  description: "Book a place for your meeting with our modern, user-friendly platform",
};

export default function RootLayout({ children }) {
  return (
    <AuthWrapper>
      <html lang="en">
        <body className={`${inter.className} bg-gradient-to-br from-blue-50 via-white to-purple-50`}>
          <div className="relative">
            {/* Background decorative elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary-200/30 to-secondary-200/30 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-accent-200/30 to-primary-200/30 rounded-full blur-3xl"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-secondary-200/20 to-accent-200/20 rounded-full blur-3xl"></div>
            </div>
            
            <Header />
            <main className="min-h-[80vh] relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
              {children}
            </main>
            <Footer />
          </div>
          <ToastContainer 
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            toastClassName="rounded-xl shadow-soft"
          />
        </body>
      </html>
    </AuthWrapper>
  );
}
