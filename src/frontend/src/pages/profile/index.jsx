import { useState } from "react";

import {
  ChevronRight,
  Palette,
  User,
  LogOut,
  Shield,
} from "lucide-react";

import { themes } from "../../theme/themes";
import { useTheme } from "../../theme/useTheme";
import { updateTheme } from "../../services/userService";
export default function Profile() {
  const theme = useTheme();

  const [selectedTheme, setSelectedTheme] = useState(
    localStorage.getItem("app-theme") || "blue"
  );

  const [showThemeDropdown, setShowThemeDropdown] =
    useState(false);

  const handleThemeChange = async (key) => {
  try {
    const USER_ID = localStorage.getItem(
  "USER_ID"
);

    await updateTheme(USER_ID, key);

    localStorage.setItem("app-theme", key);

    setSelectedTheme(key);

    window.dispatchEvent(
      new Event("theme-changed")
    );
  } catch (err) {
    console.error("Theme update failed", err);
  }
};

  const settingsItems = [
    {
      id: "account",
      title: "Account Management",
      subtitle: "Manage your profile & preferences",
      icon: User,
    },
    {
      id: "theme",
      title: "Change Theme",
      subtitle: "Customize app appearance",
      icon: Palette,
    },
    {
      id: "privacy",
      title: "Privacy & Security",
      subtitle: "Manage security settings",
      icon: Shield,
    },
    {
      id: "logout",
      title: "Sign Out",
      subtitle: "Logout from your account",
      icon: LogOut,
    },
  ];

  return (
    <div
      className="min-h-screen p-6 transition-all duration-300"
      style={{
        backgroundColor: theme.secondary,
      }}
    >
      {/* HEADER */}
      <div className="mb-8">
        <h1
          className="text-2xl font-bold tracking-tight"
          style={{
            color: theme.text,
          }}
        >
          Settings
        </h1>

        <p
          className="text-sm mt-1"
          style={{
            color: theme.muted,
          }}
        >
          Manage your app preferences
        </p>
      </div>

      {/* PROFILE CARD */}
      <div
        className="rounded-2xl p-5 mb-6 border shadow-sm"
        style={{
          backgroundColor: theme.card,
          borderColor: theme.border,
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold"
            style={{
              backgroundColor: theme.primary,
              color: theme.buttonText,
            }}
          >
            B
          </div>

          <div>
            <h2
              className="font-bold text-lg"
              style={{
                color: theme.text,
              }}
            >
              Business Owner
            </h2>

            <p
              className="text-sm"
              style={{
                color: theme.muted,
              }}
            >
              biztracker@app.com
            </p>
          </div>
        </div>
      </div>

      {/* SETTINGS LIST */}
      <div className="space-y-3">
        {settingsItems.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.id}>
              {/* THEME DROPDOWN */}
              {item.id === "theme" ? (
                <div
                  className="rounded-2xl border overflow-hidden"
                  style={{
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                  }}
                >
                  <button
                    onClick={() =>
                      setShowThemeDropdown(
                        !showThemeDropdown
                      )
                    }
                    className="w-full flex items-center justify-between p-4 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="p-2 rounded-xl"
                        style={{
                          backgroundColor:
                            theme.secondary,
                        }}
                      >
                        <Icon
                          size={18}
                          style={{
                            color: theme.primary,
                          }}
                        />
                      </div>

                      <div className="text-left">
                        <h3
                          className="text-sm font-semibold"
                          style={{
                            color: theme.text,
                          }}
                        >
                          {item.title}
                        </h3>

                        <p
                          className="text-xs"
                          style={{
                            color: theme.muted,
                          }}
                        >
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <ChevronRight
                      size={18}
                      style={{
                        color: theme.muted,
                        transform:
                          showThemeDropdown
                            ? "rotate(90deg)"
                            : "rotate(0deg)",
                        transition: "0.2s",
                      }}
                    />
                  </button>

                  {/* DROPDOWN */}
                  {showThemeDropdown && (
                    <div
                      className="border-t p-3 space-y-2"
                      style={{
                        borderColor: theme.border,
                      }}
                    >
                      {Object.entries(themes).map(
                        ([key, th]) => (
                          <button
                            key={key}
                            onClick={() =>
                              handleThemeChange(key)
                            }
                            className="w-full flex items-center justify-between p-3 rounded-xl transition-all"
                            style={{
                              backgroundColor:
                                selectedTheme === key
                                  ? theme.secondary
                                  : "transparent",

                              border:
                                selectedTheme === key
                                  ? `1px solid ${theme.primary}`
                                  : `1px solid ${theme.border}`,
                            }}
                          >
                            <div className="flex items-center gap-3">
                              {/* THEME COLOR PREVIEW */}
                              <div className="flex gap-1">
                                <span
                                  className="w-3 h-3 rounded-full"
                                  style={{
                                    backgroundColor:
                                      th.primary,
                                  }}
                                />

                                <span
                                  className="w-3 h-3 rounded-full"
                                  style={{
                                    backgroundColor:
                                      th.secondary,
                                  }}
                                />
                              </div>

                              <span
                                className="text-sm font-medium"
                                style={{
                                  color: theme.text,
                                }}
                              >
                                {th.name}
                              </span>
                            </div>

                            {selectedTheme === key && (
                              <div
                                className="w-2 h-2 rounded-full"
                                style={{
                                  backgroundColor:
                                    theme.primary,
                                }}
                              />
                            )}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  className="w-full flex items-center justify-between p-4 rounded-2xl border transition-all"
                  style={{
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2 rounded-xl"
                      style={{
                        backgroundColor:
                          theme.secondary,
                      }}
                    >
                      <Icon
                        size={18}
                        style={{
                          color:
                            item.id === "logout"
                              ? "#ef4444"
                              : theme.primary,
                        }}
                      />
                    </div>

                    <div className="text-left">
                      <h3
                        className="text-sm font-semibold"
                        style={{
                          color:
                            item.id === "logout"
                              ? "#ef4444"
                              : theme.text,
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        className="text-xs"
                        style={{
                          color: theme.muted,
                        }}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    size={18}
                    style={{
                      color: theme.muted,
                    }}
                  />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}