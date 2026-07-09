import Hero from "../components/Hero";
import Features from "../components/Features";
import DashboardPreview from "../components/DashboardPreview";
import ResumeUpload from "../components/ResumeUpload";
import ResumeAnalyzer from "../components/ResumeAnalyzer";
import JobSearch from "../components/JobSearch";
import ApplicationTracker from "../components/ApplicationTracker";
import Profile from "../components/Profile";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <DashboardPreview />
      <ResumeUpload />
      <ResumeAnalyzer />
      <JobSearch />
      <ApplicationTracker />
      <Profile />
      <Footer />
    </>
  );
}

export default Home;