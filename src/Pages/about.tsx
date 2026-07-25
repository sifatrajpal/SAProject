import NavBar from "../Layout/NavBar";
import FeaturesSection from "../Components/About_Components/FeaturesSection";
import PageHeader from "../Layout/PageHeader";
import AboutIntro from "../Components/About_Components/AboutIntro";
import CommitmentSection from "../Components/About_Components/CommitmentSection";
import TeamSection from "../Components/About_Components/TeamSection";
import Footer from "../Layout/Footer";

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
