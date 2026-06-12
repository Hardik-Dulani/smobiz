import { useTheme } from "../../theme/useTheme";

export default function ThemeSwitcher() {
  const { themeName, setThemeName, themes } = useTheme();

  return (
    <select
      value={themeName}
      onChange={(e) => setThemeName(e.target.value)}
      className="h-9 px-3 border border-gray-200 rounded-lg text-sm bg-white"
    >
      {Object.keys(themes).map((name) => (
        <option key={name} value={name}>
          {name}
        </option>
      ))}
    </select>
  );
}