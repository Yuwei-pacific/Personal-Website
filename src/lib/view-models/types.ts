import type { SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "next-sanity";

type ProjectCoverImage = SanityImageSource & {
  alt: string;
  /** 动图（GIF）：生成 URL 时必须跳过 auto=format，否则只剩第一帧 */
  animated: boolean;
  asset?: {
    _id?: string;
    url?: string | null;
  } | null;
};

/** 可选的封面视频：卡片 hover 时静音循环播放 */
export type ProjectVideo = {
  url: string;
  mimeType: string;
};

export type Project = {
  _id: string;
  title: string;
  summary: string;
  year: number | null;
  projectType: string | null;
  /** 我在项目里的角色（Sanity「My roles」），首页精选上用「·」连起来显示 */
  roles: string[];
  slug: string | null;
  coverImage: ProjectCoverImage | null;
  coverVideo: ProjectVideo | null;
};

type ProjectMediaBase = {
  key: string;
  alt: string;
  caption: string | null;
  imageUrl: string;
  /** 动图（GIF）：生成 URL 时必须跳过 auto=format，否则只剩第一帧 */
  imageAnimated: boolean;
  width: number;
  height: number;
};

// 每个画廊条目都一定有一张图片：它是网格缩略图、布局宽高比的来源，
// 视频条目里还兼任封面帧。视频只是在这之上附加的可播放源。
type ProjectGalleryImage = ProjectMediaBase & {
  kind: "image";
};

type ProjectGalleryVideo = ProjectMediaBase & {
  kind: "video";
  videoUrl: string;
  mimeType: string;
};

export type ProjectGalleryItem = ProjectGalleryImage | ProjectGalleryVideo;

// 内容模块里的媒体位：图片必有（决定宽高比与 poster），视频可选
export type ProjectSectionMedia = ProjectMediaBase & {
  video: ProjectVideo | null;
};

export type ProjectSection =
  | {
      kind: "richText";
      key: string;
      heading: string | null;
      content: PortableTextBlock[];
    }
  | {
      kind: "mediaText";
      key: string;
      heading: string | null;
      content: PortableTextBlock[];
      media: ProjectSectionMedia;
    }
  | {
      kind: "media";
      key: string;
      media: ProjectSectionMedia;
      fullWidth: boolean;
    }
  | {
      kind: "mediaGroup";
      key: string;
      items: ProjectSectionMedia[];
      caption: string | null;
    }
  | {
      kind: "quote";
      key: string;
      quote: string;
      attribution: string | null;
    };

export type ProjectLink = {
  key: string;
  label: string;
  href: string | null;
  originalUrl: string | null;
};

export type ProjectDetail = {
  _id: string;
  title: string;
  summary: string;
  role: string[];
  tags: string[];
  contributors: string[];
  slug: string;
  year: number | null;
  projectType: string | null;
  client: string | null;
  location: string | null;
  links: ProjectLink[];
  coverImage: {
    url: string;
    alt: string;
    animated: boolean;
  } | null;
  coverVideo: ProjectVideo | null;
  gallery: ProjectGalleryItem[];
  sections: ProjectSection[];
  myContribution: PortableTextBlock[];
};

export type ResumeItem = {
  _id: string;
  type: "education" | "experience";
  institution: string;
  degree: string;
  location: string;
  period: string;
  details: PortableTextBlock[];
  order: number | null;
};

export type SkillCategory = {
  _id: string;
  title: string;
  order: number | null;
  skills: string[];
};

/** 简历 PDF 里的一段文字：strong 的那一截用墨色、其余用次一级的灰（只有 Regular 一个字重，手册 06） */
export type ResumeSpan = { text: string; strong: boolean };

/** 条目下面的一行说明：CMS 里的 Portable Text 摊平成「列表项 / 段落」 */
export type ResumeDetail = { kind: "bullet" | "paragraph"; spans: ResumeSpan[] };

export type ResumeEntry = {
  title: string;
  subtitle: string;
  period: string;
  location: string;
  details: ResumeDetail[];
};

export type ResumeLink = { label: string; href: string };

/** 简历 PDF 的全部内容：每一项都来自关于页的同一个出处（Sanity、字典、site-metadata），这里不新增事实 */
export type ResumeDocumentData = {
  lang: string;
  documentTitle: string;
  name: string;
  role: string;
  location: string;
  /** 邮箱、网站：都是站上已经公开的 */
  contacts: ResumeLink[];
  /** 社交账号：site-metadata 的 SOCIAL_LINKS，和页脚、菜单同一份 */
  profiles: ResumeLink[];
  profile: { title: string; body: string };
  experience: { title: string; entries: ResumeEntry[] };
  education: { title: string; entries: ResumeEntry[] };
  capabilities: { title: string; rows: { title: string; items: string[] }[] };
  languages: { title: string; items: string[] };
  /** 页脚：最新版本在哪（关于页的完整地址） */
  footer: { label: string; href: string; display: string };
};
