import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "film.susun.studio",
  appName: "SUSUNFILM Studio",
  webDir: "dist",
  ios: {
    contentInset: "never",
    backgroundColor: "#F6F3EC",
    allowsLinkPreview: false,
    scrollEnabled: false,
  },
};

export default config;
