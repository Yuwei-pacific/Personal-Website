// 简历 PDF：/[locale]/about/cv.pdf，关于页上的「Download CV」指向这里。
//
// 不手工维护 PDF：每次生成都从关于页的同一份数据来（about-data.ts 的两条 Sanity 查询 + 字典 + site-metadata），
// 由 lib/view-models/resume.ts 拼成简历、resume-document.tsx 排版。要改简历，就改关于页的出处。
//
// 缓存和关于页一样：构建时为两种语言各生成一份，之后按 60 秒兜底 + 发布 webhook（同一个 cache tag）重新生成。
// 所以生成 PDF 只在内容变了以后跑一次，不是每次下载都跑。@react-pdf/renderer 只在这里（服务端）用，访客的浏览器不加载它。
import { renderToBuffer } from "@react-pdf/renderer";

import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getResumeCopy } from "@/i18n/resume";
import { buildResumeDocument } from "@/lib/view-models/resume";

import { fetchAboutData } from "../about-data";
import { ResumeDocument } from "./resume-document";

export const dynamic = "force-static";
export const revalidate = 60;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });

  // 不吞异常：取数失败时这次不生成，已缓存的上一份照常给出
  const data = buildResumeDocument(locale, getDictionary(locale), await fetchAboutData(locale));
  const pdf = await renderToBuffer(<ResumeDocument data={data} />);

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      // attachment：点链接是下载，不是在标签页里打开（关于页的 <a download> 也给了同一个文件名）
      "Content-Disposition": `attachment; filename="${getResumeCopy(locale).fileName}"`,
      // 关于页才是可被检索的那一份，PDF 只是它的下载版
      "X-Robots-Tag": "noindex",
    },
  });
}
