export const lightTheme = {
  background: "#f4f3ff",
  card: "#ffffff",
  text: "#2A2359",
  secondaryText: "#685f91ff",
  accent: "#6C5CE7",
  border: "#D7CEFF",
  inputBg: "#ffffff",
  toggleActive: "#EAE5FF",
  toggleInactive: "#ffffff",
  shadow: "#6C5CE7",
  overlay: "rgba(0, 0, 0, 0.25)", // 🩶 gentle dark overlay for light mode
  surface: "#f4f3ff",
  danger: "#FF4D4F", // 🔴 delete / error color
  dangerBg:"#ffdbdcff"
};

export const darkTheme = {
  background: "#1E1E22",      // main dark — keep slightly warm to avoid pure black
  card: "#28282dff",          // lifted card for visual separation
  text: "#FAFAFC",            // crisp white for high readability
  secondaryText: "#D3D3DB",   // brighter neutral gray (more contrast than before)
  accent: "#7567deff",        // 💜 refined violet — slightly cooler and softer
  border: "#404046",          // visible but gentle divider
  inputBg: "#33333A",         // slightly lighter than card for clarity
  toggleActive: "#1b1b33ff",    // subtle elevated surface
  toggleInactive: "#1E1E22",   // calm dark for inactive elements
  shadow: "rgba(0, 0, 0, 0.5)", // natural dark shadow
  overlay: "rgba(20, 20, 25, 0.74)", // smoother translucent overlay
  surface: "#3A3A42",
  danger: "#FF5C5C", // 🔴 slightly warmer red for dark mode (better contrast)
  dangerBg: "#ffdfdfff"
};
