import { useTheme } from "../../theme/useTheme";

export default function Modal({
  isOpen,
  onClose,
  children,
}) {
  const theme = useTheme();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999]">
      {/* BACKDROP */}
      <div
        className="absolute inset-0 backdrop-blur-sm"
        style={{
          backgroundColor:
            theme.secondary === "#020617" ||
            theme.secondary === "#0f0f0f"
              ? "rgba(0,0,0,0.75)"
              : "rgba(0,0,0,0.35)",
        }}
        onClick={onClose}
      />

      {/* MODAL */}
      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          p-3
          sm:p-5
          overflow-y-auto
        "
      >
        <div
          className="
            relative
            w-full
            max-w-[650px]
            animate-in
            fade-in
            zoom-in-95
            duration-200
          "
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </div>
  );
}