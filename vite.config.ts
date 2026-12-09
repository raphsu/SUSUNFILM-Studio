import { defineConfig, type Plugin } from "vite";

// 正式建置自動注入嚴格 Content-Security-Policy（防止 XSS 執行外部腳本或外洩資料，同時不干擾本機 dev HMR）
const cspPlugin: Plugin = {
  name: "susunfilm-csp",
  apply: "build",
  transformIndexHtml(html) {
    const csp = [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' blob: data: http://127.0.0.1:*",
      "media-src 'self' blob: http://127.0.0.1:*",
      "font-src 'self' data: blob: https://aligned-app.github.io",
      "connect-src 'self' blob: data: http://127.0.0.1:* https://aligned-app.github.io https://api.github.com",
      "worker-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ");
    return html.replace("<head>", `<head>\n<meta http-equiv="Content-Security-Policy" content="${csp}">`);
  },
};

// 版本戳：build 當下的時間烤進程式。
export default defineConfig({
  base: "./",
  plugins: [cspPlugin],
  define: {
    __BUILD_STAMP__: JSON.stringify(
      new Date().toLocaleString("zh-TW", { hour12: false, month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit" }),
    ),
  },
});
