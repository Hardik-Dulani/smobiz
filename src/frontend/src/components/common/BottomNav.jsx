import {
  Home,
  Package,
  ClipboardList,
  User,
  BarChart3,
} from "lucide-react";

import { useTheme } from "../../theme/useTheme";

export default function BottomNav({ active, onChange }) {
  const theme = useTheme();

  const items = [
    { id: "home", icon: Home },
    { id: "orders", icon: ClipboardList },
    { id: "products", icon: Package },
    { id: "analytics", icon: BarChart3 },

    // IMPORTANT:
    // this now points to your profile/settings page
    { id: "profile", icon: User },
  ];

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 border-t flex justify-between items-center px-2 py-2 z-50 transition-all duration-300"
      style={{
        backgroundColor: theme.card,
        borderColor: theme.border,
      }}
    >
      {items.map((item) => {
        const Icon = item.icon;

        const isActive = active === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className="flex flex-col items-center justify-center flex-1"
          >
            <div
              className="p-2 rounded-full transition-all duration-200"
              style={{
                backgroundColor: isActive
                  ? theme.secondary
                  : "transparent",

                transform: isActive
                  ? "scale(1.1)"
                  : "scale(1)",
              }}
            >
              <Icon
                size={22}
                style={{
                  color: isActive
                    ? theme.primary
                    : theme.muted,

                  transition: "all 0.2s ease",
                }}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}