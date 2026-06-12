import {
  Home,
  Package,
  ClipboardList,
  User,
  BarChart3,
} from "lucide-react";

import { useTheme } from "../../theme/useTheme";
import logo from "../../assets/logo.png";
export default function TopNav({ active, onChange }) {
  const theme = useTheme();

  const items = [
    { id: "home", label: "Home", icon: Home },
    { id: "orders", label: "Orders", icon: ClipboardList },
    { id: "products", label: "Products", icon: Package },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <div
      className="hidden md:flex justify-between items-center px-6 py-3 border-b transition-all duration-300 fixed top-0 right-0 left-0 z-50 "
      style={{
        backgroundColor: theme.card,
        borderColor: theme.border,
      }}
    >
      {/* BRAND */}
<div className="flex items-center">
  <img
    src={logo}
    alt="Brand Logo"
    className="w-15 h-10 rounded-xl object-cover shadow-sm"
  />

  
</div>

      {/* NAV ITEMS */}
      <div className="flex gap-4">
        {items.map((item) => {
          const Icon = item.icon;

          const isActive = active === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="flex items-center gap-1 px-3 py-1 rounded-lg text-sm transition-all duration-200"
              style={{
                backgroundColor: isActive
                  ? theme.secondary
                  : "transparent",

                color: isActive
                  ? theme.primary
                  : theme.muted,
              }}
            >
              <Icon size={16} />

              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}