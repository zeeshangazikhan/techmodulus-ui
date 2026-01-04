import Home3 from "@/components/layout/main/Home3";
import ThemeController from "@/components/shared/others/ThemeController";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export const metadata = {
  title: "Home-3 Dark | techmodulus - educations",
  description: "Home-3 Dark | techmodulus - educations",
};
const Home_2_Dark = () => {
  return (
    <PageWrapper>
      <main className="is-dark">
        <Home3 />
        <ThemeController />
      </main>
    </PageWrapper>
  );
};

export default Home_2_Dark;
