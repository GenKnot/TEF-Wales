import type { Metadata } from "next";
import type { PropsWithChildren } from "react";
import { Manrope } from "next/font/google";

import ThemeProvider from "theme/ThemeProvider";
import Progress from "components/Progress";
import ScrollCue from "components/ScrollCue";
import PageProgress from "components/common/PageProgress";
import "plugins/scrollcue/scrollCue.css";
import "assets/scss/style.scss";

const manrope = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TEF Canada — Wales College | Centre d'examen agréé / Approved Examination Centre",
  description:
    "Wales College is an approved TEF Canada examination centre in Scarborough, Ontario. Register for your TEF Canada exam today.",
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <body className={manrope.className}>
        <ThemeProvider>{children}</ThemeProvider>
        <ScrollCue />
        <PageProgress />
        <Progress />
      </body>
    </html>
  );
}
