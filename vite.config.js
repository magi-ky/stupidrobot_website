import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `base` must match the GitHub repository name:
// https://magi-ky.github.io/stupidrobot_website/
export default defineConfig({
  plugins: [react()],
  base: "/stupidrobot_website/",
});
