import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "Покос травы • Могилёв и район",
  description: "Покос травы и стрижка газона в Могилёве и районе. Прайс и быстрая заявка онлайн."
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(() => {
  try {
    const t = localStorage.getItem("theme") || "auto";
    document.documentElement.dataset.theme = t;
  } catch {}
})();`}
        </Script>
        {children}
      </body>
    </html>
  );
}
