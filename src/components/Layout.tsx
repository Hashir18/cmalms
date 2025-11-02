import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { useAuth } from "@/hooks/useAuth";
import { BookOpen, Home, Users, FileText, Settings, LogOut, Award } from "lucide-react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin, signOut } = useAuth();
  const location = useLocation();

  const navItems = [
    { to: "/", icon: Home, label: "Dashboard" },
    ...(isAdmin ? [
      { to: "/admin/users", icon: Users, label: "User Management" },
      { to: "/admin/papers", icon: FileText, label: "Papers" },
    ] : []),
    { to: "/courses", icon: BookOpen, label: "Courses" },
    { to: "/recognition", icon: Award, label: "Recognition" },
    { to: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-sidebar-background border-b border-sidebar-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-sidebar-foreground">CMA Learn Hub</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.to;
                return (
                  <Link key={item.to} to={item.to}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className="flex items-center space-x-2"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Button>
                  </Link>
                );
              })}
              <Button
                variant="ghost"
                onClick={signOut}
                className="flex items-center space-x-2 text-destructive"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;
