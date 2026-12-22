import type { MouseEvent } from "react";

export const GITHUB_URL = "https://github.com/funnyBonesWare";
export const LINKEDIN_URL = "https://www.linkedin.com/in/sahil-siddiqui-8416b8195/";
export const MEDIUM_URL = "https://medium.com/@sahilsamimsiddiqui";
export const EMAIL = "sahilsiddiquihere@gmail.com";
export const PHONE = "+91 95617 06100";

export function openTopLevel(url: string) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    const topWindow = typeof window === "undefined" ? null : window.top;
    if (!topWindow || topWindow === window.self) return;
    event.preventDefault();
    try {
      topWindow.location.href = url;
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };
}

export const SITE_URL = "https://sahilsiddiqui.xyz";
