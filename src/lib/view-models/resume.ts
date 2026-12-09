// 简历 PDF 的视图模型：把关于页已经在用的几份内容拼成一份简历，不新增任何事实。
//   履历 / 教育 / 能力 → Sanity（与关于页同一组查询，见 about/about-data.ts）
//   简介、语言、各节标题 → 字典里关于页那一段（dictionary.about）
//   姓名、身份、所在地、邮箱、网站、社交账号 → site-metadata.ts
// 只有「Profile」「Latest version」这类标签是简历自己的（i18n/resume.ts）。
// 要改简历内容，改上面这些出处；关于页和 PDF 一起变。
import type { PortableTextBlock } from "next-sanity";

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getResumeCopy } from "@/i18n/resume";
import {
  SITE_DOMAIN,
  SITE_EMAIL,
  SITE_NAME,
  SITE_ROLE,
  SITE_LOCATIONS,
  SOCIAL_LINKS,
  localizedAbsoluteUrl,
} from "@/lib/site-metadata";

import type { AboutData } from "./home";
import type { ResumeDetail, ResumeDocumentData, ResumeEntry, ResumeItem } from "./types";

/** 去掉协议和 www.，印在纸上也读得出来、抄得下来 */
const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

type Span = { _type: "span"; text: string; marks?: string[] };

const isSpan = (child: unknown): child is Span =>
  typeof child === "object" &&
  child !== null &&
  (child as { _type?: unknown })._type === "span" &&
  typeof (child as { text?: unknown }).text === "string";

// 关于页用 PortableText 渲染条目详情；PDF 里没有那套组件，摊平成「列表项 / 段落」两种行。
// 只认 strong 一种标记（CMS 里现有的就是每条第一个词加粗），链接只留文字。
function flattenDetails(value: PortableTextBlock[]): ResumeDetail[] {
  return value.flatMap((block): ResumeDetail[] => {
    if (block._type !== "block" || !Array.isArray(block.children)) return [];
    const spans = block.children.filter(isSpan).map((span) => ({
      text: span.text,
      strong: Boolean(span.marks?.includes("strong")),
    }));
    if (!spans.some((span) => span.text.trim())) return [];
    return [{ kind: block.listItem ? "bullet" : "paragraph", spans }];
  });
}

const toEntry = (item: ResumeItem): ResumeEntry => ({
  title: item.institution,
  subtitle: item.degree,
  period: item.period,
  location: item.location,
  details: flattenDetails(item.details),
});

export function buildResumeDocument(
  locale: Locale,
  dictionary: Dictionary,
  data: AboutData,
): ResumeDocumentData {
  const about = dictionary.about;
  const copy = getResumeCopy(locale);
  const aboutUrl = localizedAbsoluteUrl(locale, "/about");

  return {
    lang: locale,
    documentTitle: copy.documentTitle,
    name: SITE_NAME,
    role: SITE_ROLE,
    location: SITE_LOCATIONS[locale],
    contacts: [
      { label: SITE_EMAIL, href: `mailto:${SITE_EMAIL}` },
      { label: SITE_DOMAIN.replace(/^www\./, ""), href: localizedAbsoluteUrl(locale, "/") },
    ],
    profiles: SOCIAL_LINKS.map((link) => ({ label: displayUrl(link.href), href: link.href })),
    profile: { title: copy.profile, body: about.intro.body },
    experience: { title: about.experience, entries: data.experiences.map(toEntry) },
    education: { title: about.education, entries: data.educations.map(toEntry) },
    capabilities: {
      title: about.capabilities,
      rows: data.skillCategories.map((category) => ({ title: category.title, items: category.skills })),
    },
    languages: { title: about.languagesLabel, items: about.languages },
    footer: { label: copy.latestVersion, href: aboutUrl, display: displayUrl(aboutUrl) },
  };
}
