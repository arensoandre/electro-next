import { Montserrat } from "next/font/google";
import "../styles/bootstrap.min.css";
import "../styles/slick.css";
import "../styles/slick-theme.css";
import "../styles/nouislider.min.css";
import "../styles/font-awesome.min.css";
import "../styles/style.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";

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
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
