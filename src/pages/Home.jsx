import React from 'react';
import HeroSection from '../components/HeroSection';
import WhoWeAreSection from '../components/WhoWeAreSection';
import OurVisionSection from '../components/OurVisionSection';
import AchievementsSection from '../components/AchievementsSection';
import OurThinkingSection from '../components/OurThinkingSection';
import StoriesOfImpactSection from '../components/StoriesOfImpactSection';
import ExploreIndustrySection from '../components/ExploreIndustrySection';
import GetInTouchSection from '../components/GetInTouchSection';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 font-inter text-gray-800">
   
      <HeroSection />
      <WhoWeAreSection />
      <OurVisionSection />
      <AchievementsSection />
      <OurThinkingSection />
      <StoriesOfImpactSection />
      <ExploreIndustrySection />
      {/* <GetInTouchSection /> */}

    </div>
  );
};

export default Home;
