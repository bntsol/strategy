import type { Metadata } from "next";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { ProgressProvider } from "@/providers/ProgressProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "경영전략 연구자를 위한 Claude AI 활용 학습과정",
  description:
    "AI 도구 사용법이 아닌, 연구자의 기존 역량에 AI를 결합하는 방법을 배우는 13단계 학습과정",
  icons: [],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const t = localStorage.getItem('hyunju-theme');
                const d = t !== 'light';
                if (d) document.documentElement.classList.add('dark');
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body className="bg-white dark:bg-gray-950 text-gray-700 dark:text-gray-300 antialiased">
        <ThemeProvider>
          <ProgressProvider>{children}</ProgressProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
