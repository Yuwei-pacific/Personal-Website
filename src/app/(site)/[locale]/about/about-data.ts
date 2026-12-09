import { cache } from "react";

import type { Locale } from "@/i18n/config";
import { normalizeAboutData } from "@/lib/view-models/home";
import { sanityFetch } from "@/sanity/fetch";
import { RESUME_QUERY, SKILLS_QUERY } from "@/sanity/queries";

// 关于页和简历 PDF（cv.pdf/route.tsx）共用的取数：同一组查询、同一个归一化。
// Studio 里改了履历或能力，两边一起变 —— 简历不另存一份。
// 不吞异常（见 page.tsx 的说明）：两个查询共用一次 await，任一失败整页走 error.tsx，
// 简历路由则不生成新文件、继续给上一份。半空的简历比没有更新更糟。
export const fetchAboutData = cache(async (locale: Locale) => {
  const [skillsResult, resumeResult] = await Promise.all([
    sanityFetch({ query: SKILLS_QUERY, params: { locale } }),
    sanityFetch({ query: RESUME_QUERY, params: { locale } }),
  ]);

  return normalizeAboutData({
    skillCategories: skillsResult.data,
    resumeItems: resumeResult.data,
  });
});
