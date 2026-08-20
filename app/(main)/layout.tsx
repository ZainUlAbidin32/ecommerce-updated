import AIAssistant from "@/components/AIAssistant";
import ChatWidgetProvider from "@/components/ChatWidgetProvider";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext";
import { FloatingWidgetProvider } from "@/context/FloatingWidgetContext";
import { WishlistProvider } from "@/context/WishlistContext";


export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <WishlistProvider>
      <CartProvider>
        <FloatingWidgetProvider>
          <Navbar />
          {children}
          <Footer />

          <AIAssistant />
          <ChatWidgetProvider />
        </FloatingWidgetProvider>
      </CartProvider>
    </WishlistProvider>
  );
}
