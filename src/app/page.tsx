import { HeroSection }          from "@/components/sections/HeroSection";
import { DeploymentTimeline }   from "@/components/sections/DeploymentTimeline";
import { MissionProjects }      from "@/components/sections/MissionProjects";
import { BuildLogsSection }     from "@/components/sections/BuildLogsSection";
import { CurrentlyThinking }    from "@/components/sections/CurrentlyThinking";
import { CommunitySection }     from "@/components/sections/CommunitySection";
import { GraveyardSection }     from "@/components/sections/GraveyardSection";
import { RevenueDashboard }     from "@/components/sections/RevenueDashboard";
import { ConnectSection }       from "@/components/sections/ConnectSection";
import { JoinJourneySection }   from "@/components/sections/JoinJourneySection";
import { EasterEgg }            from "@/components/ui/EasterEgg";

export default function Home() {
  return (
    <>
      <HeroSection />
      <DeploymentTimeline />
      <MissionProjects />
      <BuildLogsSection />
      <CurrentlyThinking />
      <CommunitySection />
      <GraveyardSection />
      <RevenueDashboard />
      <ConnectSection />
      <JoinJourneySection />
      <EasterEgg />
    </>
  );
}
