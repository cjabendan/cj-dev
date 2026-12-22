import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Certifications from "@/components/sections/Certifications";
import CTA from "@/components/sections/CTA";
import Experience from "@/components/sections/Experience";
import PersonalGallery from "@/components/sections/PersonalGallery";
import ProfileHeader from "@/components/sections/ProfileHeader";
import Projects from "@/components/sections/Projects";
import Recommendations from "@/components/sections/Recommendations";
import TechStack from "@/components/sections/TechStack";

export default function Portfolio() {
  return (
    <div className="min-h-screen lg:flex lg:justify-center">
      <Navbar />
      <div className="flex-1 min-w-0 flex flex-col max-w-[840px]">
        <main className="flex-1 px-5 sm:px-8 lg:px-12">
          <ProfileHeader />
          <About />
          <Projects />
          <Experience />
          <TechStack />
          <Certifications />
          <Recommendations />
          <PersonalGallery />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}
