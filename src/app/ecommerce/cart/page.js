import CartMain from "@/components/layout/main/ecommerce/CartMain";
import ThemeController from "@/components/shared/others/ThemeController";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export const metadata = {
  title: "Cart | techmodulus - educations",
  description: "Cart | techmodulus - educations",
};

const Cart = async () => {
  return (
    <PageWrapper>
      <main>
        <CartMain />
        <ThemeController />
      </main>
    </PageWrapper>
  );
};

export default Cart;
