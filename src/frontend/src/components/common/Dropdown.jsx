import { useState, useRef, useEffect } from "react";
import { useTheme } from "../../theme/useTheme";

export default function Dropdown({
  items = [],
  value,
  placeholder = "Select",
  onSelect,
}) {
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  const theme = useTheme();

  const selectedItem = items.find((i) => i.value === value);

  // Close when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () =>
      document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-3 py-2 text-xs border rounded-lg shadow-sm transition-all duration-200"
        style={{
          backgroundColor: theme.inputBg,
          borderColor: theme.border,
          color: theme.text,
        }}
      >
        <span
          style={{
            color: selectedItem
              ? theme.text
              : theme.muted,
            fontWeight: selectedItem ? 500 : 400,
          }}
        >
          {selectedItem?.label || placeholder}
        </span>

        <svg
          className={`w-3.5 h-3.5 ml-2 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          style={{
            color: open
              ? theme.primary
              : theme.muted,
          }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 w-full mt-1 rounded-xl shadow-xl z-[9999] max-h-60 overflow-y-auto py-1 animate-in fade-in zoom-in-95 duration-100 border"
          style={{
            backgroundColor: theme.card,
            borderColor: theme.border,
          }}
        >
          {items.map((item) => {
            const isSelected = item.value === value;

            return (
              <div
  key={item.value}
  onClick={() => {
    onSelect(item);
    setOpen(false);
  }}
  onMouseEnter={(e) => {
    if (!isSelected) {
      e.currentTarget.style.backgroundColor = theme.secondary;
      e.currentTarget.style.color = theme.primary;
    }
  }}
  onMouseLeave={(e) => {
    if (!isSelected) {
      e.currentTarget.style.backgroundColor = "transparent";
      e.currentTarget.style.color = theme.text;
    }
  }}
  className="px-3 py-2 text-xs cursor-pointer transition-all duration-150"
  style={{
    backgroundColor: isSelected
      ? theme.secondary
      : "transparent",

    color: isSelected
      ? theme.primary
      : theme.text,

    fontWeight: isSelected ? 600 : 400,
  }}
>
                {item.label}

                {item.price && (
                  <span
                    className="float-right font-medium"
                    style={{
                      color: theme.muted,
                    }}
                  >
                    ₹{item.price}
                  </span>
                )}
              </div>
            );
          })}

          {items.length === 0 && (
            <div
              className="px-3 py-2 text-xs"
              style={{
                color: theme.muted,
              }}
            >
              No options found
            </div>
          )}
        </div>
      )}
    </div>
  );
}