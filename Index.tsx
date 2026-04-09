import { useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import ProfileSection from "@/components/sections/ProfileSection";
import SummarySection from "@/components/sections/SummarySection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import EducationSection from "@/components/sections/EducationSection";

const sections: Record<string, React.FC> = {
  profile: ProfileSection,
  summary: SummarySection,
  experience: ExperienceSection,
  education: EducationSection,
};

const Index = () => {
  const [activeSection, setActiveSection] = useState("profile");

  const ActiveComponent = sections[activeSection];

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Background blurred blobs */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-primary/[0.03] blur-3xl" />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute top-1/2 right-10 w-64 h-64 rounded-full bg-accent/[0.03] blur-3xl" />
      </div>

      <DashboardSidebar
        activeSection={activeSection}
        onSectionChange={(s) => setActiveSection(s)}
      />

      <main className="ml-64 flex-1">
        <div className="max-w-5xl mx-auto p-6 lg:p-10">
          <ActiveComponent key={activeSection} />
        </div>
      </main>
    </div>
  );
};

export default Index;
