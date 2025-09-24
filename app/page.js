import Header from "./components/Header";
import CompanyInfoSection from "./components/CompanyInfoSection";
import CreationsSection from "./components/CreationsSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="w-screen font-josefinsans">
      <div className="mx-auto flex flex-col gap-10 lg:gap-30">
        <Header />
        <CompanyInfoSection />
        <CreationsSection />
        <Footer />
      </div>
    </div>
  );
}
