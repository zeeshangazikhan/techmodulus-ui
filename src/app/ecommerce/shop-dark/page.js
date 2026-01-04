import ShopMain from "@/components/layout/main/ecommerce/ShopMain";
import ThemeController from "@/components/shared/others/ThemeController";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export const metadata = {
  title: "Shop Dark | techmodulus - educations",
  description: "Shop Dark | techmodulus - educations",
};

const Shop_Dark = async () => {
  return (
    <PageWrapper>
      <main className="is-dark">
        <ShopMain />
        <ThemeController />
      </main>
    </PageWrapper>
  );
};

export default Shop_Dark;
