"use client";

import { useState, type ReactNode } from "react";
import {
  ChevronRight,
  ChevronsUpDown,
  FolderOpen,
  Plus,
  RotateCcw,
  Timer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWorkspaceStore } from "@/stores/workspace-store";

export type SettingsPageId =
  | "about"
  | "appearance"
  | "interface"
  | "editor"
  | "files-links"
  | "hotkeys"
  | "keychain"
  | "core-plugins"
  | "community-plugins"
  | "canvas"
  | "note-composer"
  | "backlinks"
  | "quick-switcher"
  | "command-palette"
  | "templates"
  | "daily-notes"
  | "sync"
  | "file-recovery"
  | "page-preview";

interface SettingsPageProps {
  pageId: SettingsPageId;
  pageLabel: string;
}

interface SettingsCardProps {
  children: ReactNode;
  className?: string;
}

interface SettingRowProps {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

function SettingsCard({ children, className }: SettingsCardProps) {
  return (
    <section
      className={cn(
        "divide-y divide-obsidian-line/70 overflow-hidden rounded-lg bg-obsidian-panel px-5",
        className,
      )}
    >
      {children}
    </section>
  );
}

function SettingRow({ title, description, action, className }: SettingRowProps) {
  return (
    <div className={cn("flex min-h-[74px] items-center justify-between gap-6 py-4", className)}>
      <div className="min-w-0">
        <div className="text-sm font-medium text-obsidian-text">{title}</div>
        {description ? <div className="mt-1 text-xs leading-5 text-obsidian-faint">{description}</div> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-3 mt-7 px-0.5 text-base font-semibold text-obsidian-text first:mt-0">{children}</h3>;
}

function SettingSwitch({ defaultChecked = false, label }: { defaultChecked?: boolean; label: string }) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <button
      aria-checked={checked}
      aria-label={label}
      className={cn(
        "relative h-6 w-11 rounded-full border border-transparent transition-colors",
        checked ? "bg-obsidian-accent" : "bg-obsidian-raised",
      )}
      onClick={() => setChecked((value) => !value)}
      role="switch"
      type="button"
    >
      <span
        className={cn(
          "absolute left-px top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-5" : "translate-x-0",
        )}
      />
    </button>
  );
}

function SettingSelect({
  options,
  initialValue,
  onChange,
}: {
  options: string[];
  initialValue?: string;
  onChange?: (value: string) => void;
}) {
  const initialIndex = Math.max(0, options.indexOf(initialValue ?? options[0]));
  const [index, setIndex] = useState(initialIndex);

  const cycleValue = () => {
    const nextIndex = (index + 1) % options.length;
    setIndex(nextIndex);
    onChange?.(options[nextIndex]);
  };

  return (
    <button
      className="inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm font-medium text-obsidian-text hover:bg-obsidian-raised"
      onClick={cycleValue}
      type="button"
    >
      {options[index]}
      <ChevronsUpDown className="h-4 w-4 text-obsidian-faint" />
    </button>
  );
}

function SettingLink({ label }: { label?: string }) {
  return (
    <button
      aria-label={label ?? "打开设置"}
      className="rounded p-1 text-obsidian-dim hover:bg-obsidian-raised hover:text-obsidian-text"
      type="button"
    >
      <ChevronRight className="h-4 w-4" />
    </button>
  );
}

function RangeControl({ defaultValue, suffix = "" }: { defaultValue: number; suffix?: string }) {
  const [value, setValue] = useState(defaultValue);

  return (
    <div className="flex items-center gap-3">
      <button aria-label="恢复默认值" className="text-obsidian-dim hover:text-obsidian-text" type="button">
        <RotateCcw className="h-4 w-4" />
      </button>
      <span className="min-w-10 text-right text-sm font-medium text-obsidian-text">
        {value}
        {suffix}
      </span>
      <input
        aria-label="调整数值"
        className="w-28 accent-[hsl(var(--obsidian-accent))]"
        max="150"
        min="50"
        onChange={(event) => setValue(Number(event.target.value))}
        type="range"
        value={value}
      />
    </div>
  );
}

function AboutPage() {
  return (
    <>
      <SettingsCard>
        <SettingRow
          action={<Button variant="solid">重新启动应用</Button>}
          description={
            <>
              安装程序版本: 1.8.10
              <br />
              准备安装新版本。
              <br />
              <button className="underline underline-offset-2" type="button">阅读更新日志</button>
            </>
          }
          title="版本 1.13.4"
        />
        <SettingRow
          action={<SettingSwitch defaultChecked label="自动更新" />}
          description="关闭后 Jianmu 将不会自动更新。"
          title="自动更新"
        />
        <SettingRow
          description="自动更新至内部版本以体验最新功能。请注意，内部版本可能不太稳定。"
          title="接收内部版本"
        />
        <SettingRow
          action={<SettingSelect initialValue="简体中文" options={["简体中文", "English"]} />}
          description={
            <>
              更改界面语言。
              <br />
              <button className="underline underline-offset-2" type="button">显示如何给 Jianmu 添加你的母语</button>
            </>
          }
          title="语言"
        />
        <SettingRow action={<Button variant="panel">打开</Button>} description="获取关于使用 Jianmu 的帮助。" title="获取帮助" />
      </SettingsCard>

      <SectionTitle>帐户</SectionTitle>
      <SettingsCard>
        <SettingRow
          action={
            <div className="flex gap-2">
              <Button variant="panel">登录</Button>
              <Button variant="panel">注册</Button>
            </div>
          }
          description="你没有登录。使用 Jianmu 同步服务、发布服务以及获取内部版本都需要你登录账号。"
          title="你的帐户"
        />
        <SettingRow
          action={
            <div className="flex gap-2">
              <Button variant="panel">激活</Button>
              <Button variant="panel">购买</Button>
            </div>
          }
          description={
            <>
              帮助保持 Jianmu 100% 由用户支持
              <br />
              <button className="underline underline-offset-2" type="button">了解更多</button>
            </>
          }
          title="商用许可证"
        />
      </SettingsCard>

      <SectionTitle>高级</SectionTitle>
      <SettingsCard>
        <SettingRow
          action={
            <div className="flex items-center gap-3">
              <Timer className="h-4 w-4 text-obsidian-dim" />
              <SettingSwitch label="应用启动缓慢时进行通知" />
            </div>
          }
          description="通过查看导致应用加载缓慢的原因来诊断问题。"
          title="应用启动缓慢时进行通知"
        />
        <SettingRow action={<SettingSwitch label="命令行界面" />} description="允许从命令行与 Jianmu 交互。" title="命令行界面" />
        <SettingRow
          action={<SettingSwitch defaultChecked label="硬件加速" />}
          description={
            <>
              开启硬件加速，即使用 GPU 让 Jianmu 运行更流畅。
              <span className="ml-2 text-orange-500">如果关闭此选项，Jianmu 的性能将严重下降。</span>
            </>
          }
          title="硬件加速"
        />
      </SettingsCard>
    </>
  );
}

function AppearancePage() {
  const theme = useWorkspaceStore((state) => state.theme);
  const setTheme = useWorkspaceStore((state) => state.setTheme);

  return (
    <>
      <SettingsCard>
        <SettingRow
          action={
            <SettingSelect
              initialValue={theme === "dark" ? "深色" : "浅色"}
              onChange={(value) => {
                if (value === "深色" || value === "浅色") {
                  setTheme(value === "深色" ? "dark" : "light");
                }
              }}
              options={["跟随系统", "浅色", "深色"]}
            />
          }
          description="设置 Jianmu 的基础颜色。"
          title="基础颜色"
        />
        <SettingRow
          action={
            <div className="flex items-center gap-4">
              <RotateCcw className="h-4 w-4 text-obsidian-dim" />
              <button aria-label="主题色" className="h-6 w-6 rounded-full bg-obsidian-accent" type="button" />
            </div>
          }
          description="为 Jianmu 选择一个主题色。主题色将影响选中、链接等元素的颜色。"
          title="主题色"
        />
        <SettingRow
          action={
            <div className="flex items-center gap-2">
              <FolderOpen className="h-4 w-4 text-obsidian-faint" />
              <SettingSelect initialValue="默认" options={["默认"]} />
              <Button variant="panel">管理</Button>
            </div>
          }
          description="管理已安装的主题，或浏览社区主题。"
          title="主题"
        />
        <SettingRow description="你目前已经安装了 0 个主题" title="已安装主题" />
        <SettingRow action={<SettingLink />} description="管理用于调整应用外观的 CSS 文件集合。" title="CSS 样式代码片段" />
      </SettingsCard>

      <SectionTitle>字体</SectionTitle>
      <SettingsCard>
        <SettingRow action={<SettingLink />} description="设置 Jianmu 界面字体。在不指定其他字体的情况下，该字体将成为 Jianmu 的基础字体。" title="界面字体" />
        <SettingRow action={<SettingLink />} description="设置编辑视图和阅读视图中笔记正文的字体。" title="正文字体" />
        <SettingRow action={<SettingLink />} description="设置代码块、元数据（Frontmatter）源码等文本的字体。" title="等宽字体" />
        <SettingRow action={<RangeControl defaultValue={16} />} description="调整编辑视图及预览视图中的字体大小（单位为像素）。" title="字体大小" />
        <SettingRow action={<SettingSwitch label="快速调整字体大小" />} description="开启后可通过 Ctrl 与鼠标滚轮（或使用触摸板手势）快速调整字体大小。" title="快速调整字体大小" />
      </SettingsCard>

      <SectionTitle>高级</SectionTitle>
      <SettingsCard>
        <SettingRow action={<Button variant="panel">选择</Button>} description="给应用设置一个自定义的图标" title="自定义应用图标" />
        <SettingRow action={<SettingSwitch label="半透明效果" />} description="开启半透明效果以增强沉浸感（深色模式下开启效果更佳）。Linux 不支持此效果。" title="半透明效果" />
      </SettingsCard>
    </>
  );
}

function InterfacePage() {
  return (
    <>
      <SettingsCard>
        <SettingRow action={<SettingSwitch defaultChecked label="显示标签页标题栏" />} description="在每个标签页上方显示标题栏。" title="显示标签页标题栏" />
        <SettingRow action={<SettingSwitch defaultChecked label="显示功能区" />} description="显示窗口最左侧的功能区，以便快速执行命令。" title="显示功能区" />
        <SettingRow action={<SettingLink />} description="设置哪些命令需要显示在功能区上。" title="功能区" />
      </SettingsCard>

      <SectionTitle>高级</SectionTitle>
      <SettingsCard>
        <SettingRow action={<RangeControl defaultValue={110} suffix="%" />} description="控制应用程序的整体缩放比例" title="缩放比例" />
        <SettingRow action={<SettingSwitch defaultChecked label="原生菜单" />} description="Jianmu 中所有的菜单都会匹配操作系统，不会跟随主题样式" title="原生菜单" />
        <SettingRow action={<SettingSelect initialValue="隐藏（默认）" options={["隐藏（默认）", "显示"]} />} description="更改 Jianmu 窗口边框的样式。该设置重启应用后生效。" title="窗口边框样式" />
        <SettingRow action={<SettingSwitch defaultChecked label="在新窗口中打开设置" />} description="在独立窗口中打开设置，而不是嵌入在应用中。" title="在新窗口中打开设置" />
      </SettingsCard>
    </>
  );
}

function KeychainPage() {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between px-0.5">
        <h2 className="text-base font-semibold text-obsidian-text">密钥</h2>
        <button aria-label="添加密钥" className="rounded p-1 text-obsidian-faint hover:bg-obsidian-raised" type="button">
          <Plus className="h-5 w-5" />
        </button>
      </div>
      <div className="rounded-lg bg-obsidian-panel px-5 py-5 text-sm text-obsidian-faint">
        尚未添加密钥。密钥用于存储插件使用的 API 密钥和密码等信息。
      </div>
    </div>
  );
}

function CanvasPage() {
  return (
    <SettingsCard>
      <SettingRow action={<SettingSelect initialValue="仓库的根目录" options={["仓库的根目录"]} />} title="新白板文件的默认位置" />
      <SettingRow action={<SettingSelect initialValue="移动白板" options={["移动白板", "缩放白板"]} />} title="默认鼠标滚轮行为" />
      <SettingRow action={<SettingSelect initialValue="显示菜单" options={["显示菜单", "移动卡片"]} />} title="默认 ⌘ Drag 行为" />
      <SettingRow action={<SettingSelect initialValue="总是" options={["总是", "悬停时", "从不"]} />} title="显示卡片标签" />
      <SettingRow action={<SettingSwitch defaultChecked label="对齐网格" />} description="移动和缩放卡片时对齐背景网格。" title="对齐网格" />
      <SettingRow action={<SettingSwitch defaultChecked label="对齐物体" />} description="移动和缩放卡片时对齐邻近物体。" title="对齐物体" />
      <SettingRow action={<RangeControl defaultValue={100} suffix="%" />} description="较小的数值会提升性能但在缩放时会更快隐藏卡片内容。" title="隐藏卡片内容的缩放阈值" />
    </SettingsCard>
  );
}

function NoteComposerPage() {
  return (
    <SettingsCard>
      <SettingRow action={<SettingSelect initialValue="链接存放移动内容的笔记" options={["链接存放移动内容的笔记", "保留原文"]} />} description="移动内容后，在原笔记中用于替代原内容的方式。" title="替代原文的方式" />
      <SettingRow
        action={<SettingSelect initialValue="例: 文件夹/笔记" options={["例: 文件夹/笔记"]} />}
        description="该选项用于指定合并或提取笔记时使用的模板文件。模板支持的变量为：{{content}}、{{fromTitle}}、{{newTitle}}、{{date:FORMAT}}。"
        title="模板文件位置"
      />
      <SettingRow action={<SettingSwitch defaultChecked label="合并提示" />} description="在合并两篇笔记前通过对话框询问是否合并。" title="合并提示" />
    </SettingsCard>
  );
}

function BacklinksPage() {
  return (
    <SettingsCard>
      <SettingRow action={<SettingSwitch label="在标签页中显示反向链接" />} description="在标签页底部显示当前笔记的反向链接。" title="在标签页中显示反向链接" />
    </SettingsCard>
  );
}

function DailyNotesPage() {
  return (
    <SettingsCard>
      <SettingRow action={<SettingSelect initialValue="2026-08-17" options={["2026-08-17"]} />} description="选择日记的命名方式。" title="日期格式" />
      <SettingRow
        action={
          <input
            aria-label="自定义日期格式"
            className="h-9 w-48 rounded-md border border-obsidian-line bg-obsidian-base px-3 text-sm text-obsidian-text outline-none focus:border-obsidian-accent"
            defaultValue="YYYY-MM-DD"
          />
        }
        description={
          <>
            更多语法，请参阅: <button className="underline underline-offset-2" type="button">时间格式参考</button>
            <br />
            这是当前所用格式的样例: <span className="font-semibold text-obsidian-accent">2026-08-17</span>
          </>
        }
        title="自定义格式"
      />
      <SettingRow
        action={
          <input
            aria-label="新笔记的存放位置"
            className="h-9 w-48 rounded-md border border-obsidian-line bg-obsidian-base px-3 text-sm text-obsidian-text outline-none placeholder:text-obsidian-dim focus:border-obsidian-accent"
            placeholder="例: 文件夹 1/文件夹 2"
          />
        }
        description="指定新笔记的存放路径。"
        title="新笔记的存放位置"
      />
      <SettingRow action={<SettingSelect initialValue="未选择文件" options={["未选择文件"]} />} description="指定日记模板文件的路径。" title="日记模板位置" />
    </SettingsCard>
  );
}

function PlaceholderPage({ pageLabel }: { pageLabel: string }) {
  return (
    <div className="flex min-h-[360px] items-center justify-center">
      <div className="text-center">
        <h2 className="text-base font-semibold text-obsidian-text">{pageLabel}</h2>
        <p className="mt-2 text-sm text-obsidian-faint">待补充页面</p>
      </div>
    </div>
  );
}

export function SettingsPage({ pageId, pageLabel }: SettingsPageProps) {
  switch (pageId) {
    case "about":
      return <AboutPage />;
    case "appearance":
      return <AppearancePage />;
    case "interface":
      return <InterfacePage />;
    case "keychain":
      return <KeychainPage />;
    case "canvas":
      return <CanvasPage />;
    case "note-composer":
      return <NoteComposerPage />;
    case "backlinks":
      return <BacklinksPage />;
    case "daily-notes":
      return <DailyNotesPage />;
    default:
      return <PlaceholderPage pageLabel={pageLabel} />;
  }
}
