// 资料表里的「CV」一行：下载由这一页同一份数据生成的简历 PDF（about/cv.pdf/route.tsx）。
//
//   CV          Download  PDF · English                    ⤓
//
// 它是资料表的第四行，不是表下面另挂的按钮：标签在左，值在右，挂在表的同一组墨线上（手册 07：先定对齐线，
// 再放东西）。值是一条文字链：动词上一道直的细线 Coral（手册 08：链接用直的细线，手画线不做链接的下划线；
// 这一屏手画的 Coral 线只有大标题划的那个词）。后面一段淡墨字写文件是什么：格式和语言。语言就是这一页的语言，
// PDF 按同一个 locale 生成，不会过时。页数不写：要知道得先把 PDF 排一遍，而且履历一改就变。
//
// 行尾的图标和下面履历行的展开箭头同一种笔画、同一个位置（右端，淡墨，悬停变墨），但多一道底线：
// 这一行是「存下来」，不是「展开」，也和这一屏底部滚动指引的 ↓ 分开。悬停或键盘聚焦时箭头落到底线上，
// 这一下是整行唯一的动作；减弱动态时只变颜色。按下时整条链接变淡，和全站文字链一样。
//
// 普通 <a download>，不用 next/link：目标是文件，不该被客户端路由接走或预取。
import { RESUME_FORMAT, RESUME_PATH, getResumeCopy } from "@/i18n/resume";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";

import { MetaItem } from "@/components/ui/meta-list";

export function CvDownloadRow({ locale }: { locale: Locale }) {
  const copy = getResumeCopy(locale);

  return (
    <MetaItem tone="light" label={copy.rowLabel}>
      <a
        href={localizedPath(locale, RESUME_PATH)}
        download={copy.fileName}
        type="application/pdf"
        // 读屏念「Download CV, PDF, English」：看得见的字按原来的顺序都在里面，只补上名词 CV（链接列表里
        // 没有左边那格标签）。不用 sr-only 拼：几段 span 拼出来的名字会多出空格
        aria-label={`${copy.download} ${copy.rowLabel}, ${RESUME_FORMAT}, ${copy.language}`}
        // 链接撑满值这一格、上下伸到行的边线：这一格都能点，手机上点按区不小于 44 px
        className="group/cv -my-3 flex touch-manipulation items-baseline gap-x-3 py-3 transition-opacity duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:opacity-60"
      >
        <span className="underline decoration-accent decoration-1 underline-offset-[5px]">{copy.download}</span>
        <span className="text-design-light-text-muted transition-colors duration-fast ease-design-out group-hover/cv:text-design-light-text-secondary group-focus-visible/cv:text-design-light-text-secondary">
          {RESUME_FORMAT} · {copy.language}
        </span>
        <DownloadGlyph />
      </a>
    </MetaItem>
  );
}

// 箭头落到一道底线上。几何和 lucide 的 arrow-down-to-line 一样（履历行用的是同一套 lucide 线条），
// 拆成两组是为了只让箭头动：底线不动，箭头往下 3 个单位，尖碰到线。
function DownloadGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      // 和履历行的箭头一样 16 px；没有基线，用 self-center 和这一行的字居中
      className="ml-auto h-4 w-4 shrink-0 self-center text-design-light-text-muted transition-colors duration-fast ease-design-out group-hover/cv:text-design-light-text-primary group-focus-visible/cv:text-design-light-text-primary"
    >
      <g className="transition-transform duration-fast ease-design-out motion-safe:group-hover/cv:translate-y-[3px] motion-safe:group-focus-visible/cv:translate-y-[3px]">
        <path d="M12 3v14" />
        <path d="m6 11 6 6 6-6" />
      </g>
      <path d="M5 21h14" />
    </svg>
  );
}
