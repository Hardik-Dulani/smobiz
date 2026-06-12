import {useEffect, useState } from "react";

import Home from "./pages/Home";
import ProfilePage from "./pages/profile";

import BottomNav from "./components/common/BottomNav";
import TopNav from "./components/common/TopNav";

import { useTheme } from "./theme/useTheme";

import AuthPage from "./pages/Auth";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  const [isAuthenticated, setIsAuthenticated] =
    useState(false);

  useEffect(() => {
    const token =
      localStorage.getItem("ACCESS_TOKEN");

    setIsAuthenticated(!!token);
  }, []);

  const theme = useTheme();

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return <Home />;

      case "orders":
        return <div className="p-4">Orders</div>;

      case "products":
        return <div className="p-4">Products</div>;

      case "analytics":
        return <div className="p-4">Analytics</div>;

      case "profile":
        return <ProfilePage />;

      default:
        return <Home />;
    }
  };

  if (!isAuthenticated) {
  return (
    <AuthPage
      onLogin={() =>
        setIsAuthenticated(true)
      }
    />
  );
}
  return (
    
    <div
      className="min-h-screen transition-all duration-300"
      style={{
        backgroundColor: theme.secondary,
      }}
    >
      {/* DESKTOP NAV */}
      <TopNav 
        active={activeTab}
        onChange={setActiveTab}
      />

      {/* APP CONTAINER */}
      <div className="flex justify-center  md:px-6 md:mt-14">
        <div
          className="w-full max-w-md md:max-w-full min-h-screen relative pb-16 md:pb-0 transition-all duration-300"
          style={{
            backgroundColor: theme.secondary,
          }}
        >
          {renderScreen()}
        </div>
      </div>

      {/* MOBILE NAV */}
      <BottomNav
        active={activeTab}
        onChange={setActiveTab}
      />
    </div>
  );
}