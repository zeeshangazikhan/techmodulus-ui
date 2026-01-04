import Home6 from "@/components/layout/main/Home6";
import ThemeController from "@/components/shared/others/ThemeController";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export const metadata = {
  title: "Home-6 Marketplace | techmodulus - educations",
  description: "Home-6 Marketplace | techmodulus - educations",
};
const Home_6 = () => {
  return (
    <PageWrapper>
      <main>
        <Home6 />
        <ThemeController />
      </main>
    </PageWrapper>
  );
};

export default Home_6;
