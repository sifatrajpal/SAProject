import NavBar from "../Shared/Layout/NavBar";
import FeaturesSection from "../Components/About/FeaturesSection";
import PageHeader from "../Shared/Layout/PageHeader";
import AboutIntro from "../Components/About/AboutIntro";
import CommitmentSection from "../Components/About/CommitmentSection";
import TeamSection from "../Components/About/TeamSection";
import Footer from "../Shared/Layout/Footer";

export default function About() {
  return (
    <div className=" w-full text-black">
      <div className="bg-[#1f1f1ff0] ">
        <NavBar></NavBar>
        <PageHeader title={<>Building Strategic Infrastructure. <br />Creating Lasting Impact.</>} breadcrumb="About"></PageHeader>
      </div>
      <AboutIntro></AboutIntro>
      <FeaturesSection></FeaturesSection>
      <CommitmentSection></CommitmentSection>
      <TeamSection></TeamSection>
      <Footer></Footer>
    </div>
  );
}
