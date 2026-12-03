import { useState } from "react";
import AppHeader from "@/components/AppHeader";
import AppNavigation from "@/components/AppNavigation";
import HomePage from "@/pages/HomePage";
import WoundCapture from "@/components/WoundCapture";
import Dashboard from "@/components/Dashboard";
import HistoryPage from "@/pages/HistoryPage";
import Profile from "@/components/Profile";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");

  const getPageTitle = () => {
    switch (activeTab) {
      case "home":
        return "Wound Vision";
      case "capture":
        return "Capture Wound";
      case "dashboard":
        return "Progress Dashboard";
      case "history":
        return "History";
      case "profile":
        return "Profile";
      default:
        return "Wound Vision";
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomePage onNavigate={setActiveTab} />;
      case "capture":
        return <WoundCapture />;
      case "dashboard":
        return <Dashboard />;
      case "history":
        return <HistoryPage />;
      case "profile":
        return <Profile />;
      default:
        return <HomePage onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader 
        title={getPageTitle()} 
        showSettings={activeTab === "profile"}
      />
      
      <main className="container mx-auto px-4 py-6 max-w-md">
        {renderContent()}
      </main>

      <AppNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;