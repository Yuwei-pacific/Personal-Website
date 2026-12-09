// 简历 PDF 的版式（@react-pdf/renderer，只在服务端跑，不进浏览器的包）。
// 内容全部来自 ResumeDocumentData（lib/view-models/resume.ts），这里只管排版。
//
//   ─────────────────────────────────────────╮雨     一道线从纸的左缘流进标志顶上那一横（和页脚同一个构图、同一条线）
//   Yuwei Li                                         名字：Fraunces
//   COMMUNICATION DESIGNER & FRONTEND DEVELOPER      身份：Geist Mono 大写
//   Milan, Italy · email · site · LinkedIn …         联系方式：都是站上公开的
//   ──────────────────────────────────────────────
//   Profile      │ 关于页的那段现状                    关于页的 12 栏：标题在左 3 栏，内容从第 4 栏起
//   Experience   │ 机构            时间 · 地点
//   …            │ 职位 / 学位 + 详情
//   ─────────────────────────────────────────────
//   LATEST VERSION  yuweidesign.com/en/about    1 / 2
//
// 品牌规则照网站：Geist 只用 Regular（strong 用墨色而不是加粗）；Fraunces 只给标题；
// Coral 只落在线上（链接下面那道直线），不染字。纸是白的而不是网站的纸色：简历常被打印，底色会印出来。
import { join } from "node:path";
import type { ReactNode } from "react";

import { Document, Font, Link, Page, Path, StyleSheet, Svg, Text, View } from "@react-pdf/renderer";

import {
  FOOTER_LINE,
  MARK_ASPECT,
  MARK_BAR,
  MARK_PATH,
  MARK_VIEWBOX,
} from "@/components/ui/ink/ink-tables";
import type { ResumeDetail, ResumeDocumentData, ResumeEntry, ResumeLink } from "@/lib/view-models/types";

// 字体文件和分享图共用（src/assets/fonts，OFL）。pdf 里只嵌入用到的字形
const fontFile = (name: string) => join(process.cwd(), "src/assets/fonts", name);

Font.register({ family: "Geist", src: fontFile("Geist-Regular.ttf") });
Font.register({ family: "Geist Mono", src: fontFile("GeistMono-Regular.ttf") });
Font.register({ family: "Fraunces", src: fontFile("Fraunces-Display-Regular.ttf") });
// 默认的断词表是英语的，会把意大利语拆错；简历里宁可整词换行
Font.registerHyphenationCallback((word) => [word]);

// 网站「纸」主题的颜色（globals.css 的 --s-base-*），换算成十六进制
const color = {
  ink: "#0C0D12",
  text2: "#3A3C44",
  muted: "#5E6068",
  line: "#D6D6D2",
  lineStrong: "#B4B4AF",
  accent: "#EC4636",
};

// A4，单位 pt。左右页边 44；内容宽 507，按 12 栏（栏间 16）取左 3 栏给标题
const PAGE_WIDTH = 595.28;
const EDGE = 44;
const TITLE_COLUMN = 115;
const GUTTER = 16;

// 页眉：标志挂在线下，那一横的中线就是这道线（同页脚，ui/ink/ink-tables.ts 的 MARK_BAR）
const LINE_Y = 40;
const MARK_HEIGHT = 40;
const MARK_WIDTH = MARK_HEIGHT * MARK_ASPECT;
const MARK_LEFT = PAGE_WIDTH - EDGE - MARK_WIDTH;
const BAR = MARK_HEIGHT * MARK_BAR.thickness;
// 线伸进那一横里一点（同页脚的 0.06），接缝才看不出来
const LINE_END = MARK_LEFT + MARK_WIDTH * (MARK_BAR.x + 0.06);

// 正文：字号和行高必须写在同一个样式里 —— 只写行高时，@react-pdf 按它的默认字号（18）去乘，行距会撑开一倍多（实测）
const BODY_SIZE = 8.5;
const BODY_LINE = 1.45;
const body = { fontSize: BODY_SIZE, lineHeight: BODY_LINE };

const s = StyleSheet.create({
  page: {
    paddingTop: 48,
    paddingBottom: 64,
    paddingHorizontal: EDGE,
    fontFamily: "Geist",
    fontSize: BODY_SIZE,
    // 行高不写在 Page 上：@react-pdf 4.9 里只要行高能继承到页码那个 render 出来的 <Text>，页码就整个不画（实测）。
    // 所以正文行高写在各个文字样式上（BODY_LINE）
    color: color.text2,
    backgroundColor: "#FFFFFF",
  },
  line: { position: "absolute", left: 0, top: LINE_Y - BAR / 2 },
  mark: { position: "absolute", left: MARK_LEFT, top: LINE_Y - MARK_HEIGHT * MARK_BAR.y },

  header: { marginTop: 18, marginBottom: 22, paddingRight: MARK_WIDTH + GUTTER },
  name: { fontFamily: "Fraunces", fontSize: 30, lineHeight: 1.05, letterSpacing: -0.6, color: color.ink },
  role: {
    marginTop: 8,
    lineHeight: BODY_LINE,
    fontFamily: "Geist Mono",
    fontSize: 7,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    color: color.muted,
  },
  contacts: { marginTop: 12, rowGap: 3 },
  contactRow: { flexDirection: "row", flexWrap: "wrap", rowGap: 3 },
  contactItem: { flexDirection: "row" },
  contact: { ...body, color: color.ink },
  separator: { ...body, color: color.lineStrong, marginHorizontal: 5 },
  // 链接：墨色的字，下面一道 Coral 直线（同网站的 ui/text-link.ts）。用下边框画：@react-pdf 的下划线不认 textDecorationColor
  link: {
    ...body,
    color: color.ink,
    textDecoration: "none",
    borderBottomWidth: 0.75,
    borderBottomColor: color.accent,
  },

  section: { borderTopWidth: 0.75, borderTopColor: color.lineStrong, paddingTop: 10, marginBottom: 18 },
  sectionRow: { flexDirection: "row" },
  sectionTitle: {
    width: TITLE_COLUMN,
    marginRight: GUTTER,
    fontFamily: "Fraunces",
    fontSize: 13,
    lineHeight: 1.15,
    color: color.ink,
  },
  sectionBody: { flex: 1 },

  profile: { fontSize: 10.5, lineHeight: 1.4, color: color.ink },

  entry: { paddingVertical: 8 },
  entryDivider: { borderTopWidth: 0.5, borderTopColor: color.line },
  entryHead: { flexDirection: "row", justifyContent: "space-between" },
  entryTitles: { flex: 1, paddingRight: GUTTER },
  entryTitle: { fontFamily: "Fraunces", fontSize: 11.5, lineHeight: 1.2, color: color.ink },
  entrySubtitle: { marginTop: 2, fontSize: 9, lineHeight: BODY_LINE, color: color.ink },
  entryMeta: { width: 132, alignItems: "flex-end" },
  meta: {
    fontFamily: "Geist Mono",
    fontSize: 6.8,
    lineHeight: 1.6,
    letterSpacing: 0.3,
    textTransform: "uppercase",
    color: color.muted,
    textAlign: "right",
  },
  details: { marginTop: 5 },
  detailRow: { flexDirection: "row", marginTop: 2 },
  bullet: { width: 3, height: 3, marginTop: 4.6, marginRight: 7, borderRadius: 1.5, backgroundColor: color.muted },
  detailText: { ...body, flex: 1 },
  strong: { color: color.ink },

  capabilityRow: { flexDirection: "row", paddingVertical: 6 },
  capabilityTitle: {
    width: 150,
    paddingRight: GUTTER,
    fontFamily: "Fraunces",
    fontSize: 10.5,
    lineHeight: 1.25,
    color: color.ink,
  },
  capabilityItems: { ...body, flex: 1 },
  plain: body,

  footer: {
    position: "absolute",
    left: EDGE,
    right: EDGE + 80,
    bottom: 28,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  pageNumber: {
    position: "absolute",
    right: EDGE,
    bottom: 30,
    width: 80,
    textAlign: "right",
    fontFamily: "Geist Mono",
    fontSize: 6.5,
    letterSpacing: 0.5,
    color: color.muted,
  },
  footerLabel: {
    lineHeight: BODY_LINE,
    fontFamily: "Geist Mono",
    fontSize: 6.5,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    color: color.muted,
  },
  footerLink: { fontSize: 7.5 },
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  // minPresenceAhead：标题后面至少还放得下一段才开始这一节，标题不会孤零零落在页底
  return (
    <View style={s.section} minPresenceAhead={60}>
      <View style={s.sectionRow}>
        <Text style={s.sectionTitle}>{title}</Text>
        <View style={s.sectionBody}>{children}</View>
      </View>
    </View>
  );
}

function Detail({ detail }: { detail: ResumeDetail }) {
  const text = (
    <Text style={s.detailText}>
      {detail.spans.map((span, i) => (
        <Text key={i} style={span.strong ? s.strong : undefined}>
          {span.text}
        </Text>
      ))}
    </Text>
  );

  if (detail.kind === "paragraph") return <View style={s.detailRow}>{text}</View>;
  return (
    <View style={s.detailRow}>
      <View style={s.bullet} />
      {text}
    </View>
  );
}

function Entry({ entry, first }: { entry: ResumeEntry; first: boolean }) {
  // 一条经历不拆到两页
  return (
    <View style={first ? s.entry : [s.entry, s.entryDivider]} wrap={false}>
      <View style={s.entryHead}>
        <View style={s.entryTitles}>
          <Text style={s.entryTitle}>{entry.title}</Text>
          {entry.subtitle ? <Text style={s.entrySubtitle}>{entry.subtitle}</Text> : null}
        </View>
        <View style={s.entryMeta}>
          {entry.period ? <Text style={s.meta}>{entry.period}</Text> : null}
          {entry.location ? <Text style={s.meta}>{entry.location}</Text> : null}
        </View>
      </View>
      {entry.details.length ? (
        <View style={s.details}>
          {entry.details.map((detail, i) => (
            <Detail key={i} detail={detail} />
          ))}
        </View>
      ) : null}
    </View>
  );
}

/** 一行联系方式。分隔点跟在前一项后面：真要换行，点留在行尾，下一行不会以「·」开头 */
function ContactRow({ items }: { items: ReactNode[] }) {
  return (
    <View style={s.contactRow}>
      {items.map((item, i) => (
        <View key={i} style={s.contactItem}>
          {item}
          {i < items.length - 1 ? <Text style={s.separator}>·</Text> : null}
        </View>
      ))}
    </View>
  );
}

const linkItems = (links: ResumeLink[]) =>
  links.map((link) => (
    <Link key={link.href} src={link.href} style={s.link}>
      {link.label}
    </Link>
  ));

/**
 * 列表里的分隔：点前面是不换行空格，点总是跟着前一项（同 ContactRow）。
 * 只能用单个空格：连着两个空格时 @react-pdf 会在那里断行并补一个连字符（实测）
 */
const joinItems = (items: string[]) => items.join("\u00A0· ");

export function ResumeDocument({ data }: { data: ResumeDocumentData }) {
  return (
    <Document
      title={data.documentTitle}
      author={data.name}
      subject={data.role}
      creator={data.name}
      producer={data.name}
      language={data.lang}
    >
      <Page size="A4" style={s.page}>
        {/* 线和标志只在第一页 */}
        <Svg
          style={s.line}
          width={LINE_END}
          height={BAR}
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
        >
          <Path d={FOOTER_LINE} fill={color.ink} />
        </Svg>
        <Svg style={s.mark} width={MARK_WIDTH} height={MARK_HEIGHT} viewBox={MARK_VIEWBOX}>
          <Path d={MARK_PATH} fill={color.ink} fillRule="evenodd" />
        </Svg>

        <View style={s.header}>
          <Text style={s.name}>{data.name}</Text>
          <Text style={s.role}>{data.role}</Text>
          {/* 两行：所在地、邮箱、网站；社交账号 */}
          <View style={s.contacts}>
            <ContactRow
              items={[
                <Text key="location" style={s.contact}>
                  {data.location}
                </Text>,
                ...linkItems(data.contacts),
              ]}
            />
            <ContactRow items={linkItems(data.profiles)} />
          </View>
        </View>

        <Section title={data.profile.title}>
          <Text style={s.profile}>{data.profile.body}</Text>
        </Section>

        {/* 没有条目的一节整个不出现：网站上的「发布后会出现在这里」是给站长看的，不该印进简历 */}
        {data.experience.entries.length ? (
          <Section title={data.experience.title}>
            {data.experience.entries.map((entry, i) => (
              <Entry key={i} entry={entry} first={i === 0} />
            ))}
          </Section>
        ) : null}

        {data.education.entries.length ? (
          <Section title={data.education.title}>
            {data.education.entries.map((entry, i) => (
              <Entry key={i} entry={entry} first={i === 0} />
            ))}
          </Section>
        ) : null}

        {data.capabilities.rows.length ? (
          <Section title={data.capabilities.title}>
            {data.capabilities.rows.map((row, i) => (
              <View
                key={i}
                style={i === 0 ? s.capabilityRow : [s.capabilityRow, s.entryDivider]}
                wrap={false}
              >
                <Text style={s.capabilityTitle}>{row.title}</Text>
                <Text style={s.capabilityItems}>{joinItems(row.items)}</Text>
              </View>
            ))}
          </Section>
        ) : null}

        {data.languages.items.length ? (
          <Section title={data.languages.title}>
            <Text style={s.plain}>{joinItems(data.languages.items)}</Text>
          </Section>
        ) : null}

        <View style={s.footer} fixed>
          <Text style={[s.footerLabel, { marginRight: 8 }]}>{data.footer.label}</Text>
          <Link src={data.footer.href} style={[s.link, s.footerLink]}>
            {data.footer.display}
          </Link>
        </View>
        {/* 页码：不带行高（见 page 样式的说明） */}
        <Text
          style={s.pageNumber}
          fixed
          render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
        />
      </Page>
    </Document>
  );
}
