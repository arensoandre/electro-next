import { Montserrat } from "next/font/google";
import "../styles/bootstrap.min.css";
import "../styles/slick.css";
import "../styles/slick-theme.css";
import "../styles/nouislider.min.css";
import "../styles/font-awesome.min.css";
import "../styles/style.css";
import { CartProvider } from "@/context/CartContext";
import { NextAuthProvider } from "@/context/NextAuthProvider";
import { AuthProvider } from "@/context/AuthContext";
import { ReviewsProvider } from "@/context/ReviewsContext";
import { ToastProvider } from "@/context/ToastContext";
import { AdminProvider } from "@/context/AdminContext";
import { CurrencyProvider } from "@/context/CurrencyContext";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata = {
  title: "Electro - Loja de Eletrônicos",
  description: "Electro - Sua loja completa de eletrônicos, notebooks, smartphones e muito mais.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={montserrat.className} suppressHydrationWarning={true}>
        <NextAuthProvider>
          <AuthProvider>
          <ToastProvider>
            <CartProvider>
              <ReviewsProvider>
                <AdminProvider>
                  <CurrencyProvider>
                    {children}
                  </CurrencyProvider>
                </AdminProvider>
              </ReviewsProvider>
            </CartProvider>
          </ToastProvider>
        </AuthProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}
