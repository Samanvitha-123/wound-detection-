import { Camera, BarChart3, User, Home, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AppNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const AppNavigation = ({ activeTab, onTabChange }: AppNavigationProps) => {
  const navItems = [
    {
      id: "home",
      label: "Home",
      icon: Home,
    },
    {
      id: "capture",
      label: "Capture",
      icon: Camera,
    },
    {
      id: "dashboard",
      label: "Progress",
      icon: BarChart3,
    },
    {
      id: "history",
      label: "History",
      icon: Activity,
    },
    {
      id: "profile",
      label: "Profile",
      icon: User,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex items-center justify-around px-2 py-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 h-auto min-w-0 flex-1",
                isActive && "text-primary bg-primary/10"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive && "text-primary")} />
              <span className={cn(
                "text-xs font-medium",
                isActive ? "text-primary" : "text-muted-foreground"
              )}>
                {item.label}
              </span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
};

export default AppNavigation;