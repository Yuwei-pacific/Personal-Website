// 简历 PDF（/[locale]/about/cv.pdf）和关于页下载链接的界面文字。
// 不并进 dictionaries.ts：那份字典整份传给导航栏（客户端组件），会被打进每一个页面；这些话只有关于页和 PDF 用。
// 这里只放标签。简历里的内容（履历、能力、简介、语言、联系方式）都从关于页的同一个出处读，不在这里另写一份。
// 英语跟全站一样用英式写法，所以叫 CV（不叫 résumé）。意大利语是草稿，上线前请母语者过一遍。
import type { Locale } from "./config";
import { SITE_NAME } from "@/lib/site-metadata";

export type ResumeCopy = {
  /** 关于页上的下载链接 */
  download: string;
  /** 下载下来的文件名：两种语言各一份，名字里带语言，同时下载两份也不会互相覆盖 */
  fileName: string;
  /** PDF 的文档标题（阅读器标签页、属性面板） */
  documentTitle: string;
  /** 简介那一节的标题（正文是关于页的 intro.body） */
  profile: string;
  /** 页脚：最新版本在哪 */
  latestVersion: string;
};

/** 简历的地址（不带语言前缀，用 localizedPath 补上）；对应路由 app/(site)/[locale]/about/cv.pdf/route.tsx */
export const RESUME_PATH = "/about/cv.pdf";

const fileStem =`${SITE_NAME.replace(/\s+/g, "-")}-CV`;

const copy: Record<Locale, ResumeCopy> = {
  it: {
    download: "Scarica il CV (PDF)",
    fileName: `${fileStem}-IT.pdf`,
    documentTitle: `${SITE_NAME} — Curriculum vitae`,
    profile: "Profilo",
    latestVersion: "Versione aggiornata",
  },
  en: {
    download: "Download CV (PDF)",
    fileName: `${fileStem}-EN.pdf`,
    documentTitle: `${SITE_NAME} — CV`,
    profile: "Profile",
    latestVersion: "Latest version",
  },
};

export function getResumeCopy(locale: Locale): ResumeCopy {
  return copy[locale];
}
