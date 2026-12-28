import FlashSale from "@/app/components/flashsale/FlashSale";
import FoodList from "@/app/components/foodlist/FoodList";
import HeroSearch from "@/app/components/herosearch/HeroSearch";

export default function Home() {
  return (
    <>
      <HeroSearch />
      <FlashSale />
      <FoodList />
    </>
  );
}
