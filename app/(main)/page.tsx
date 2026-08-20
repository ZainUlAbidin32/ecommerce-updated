import Hero from "./Hero";
import Featured from "./Featured";
import ShopByCategory from "./ShopByCategory";
import PromoBanner from "./PromoBanner";
import WhyChooseUs from "./WhyChooseUs";
import Newsletter from "./NewsLetter";

export default function Home() {
  return (
    <main>
      <Hero/>
      <Featured/>
      <ShopByCategory/>
      <PromoBanner/>
      <WhyChooseUs/>
      <Newsletter/>
    </main>
  );
}
