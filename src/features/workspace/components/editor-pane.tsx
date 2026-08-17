"use client";

import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { ArrowLeft, ArrowRight, Bold, Code, Ellipsis, FilePlus2, FolderOpen, Heading1, Heading2, Italic, List, PanelRightClose, PanelRightOpen, Quote, X } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useWorkspaceStore } from "@/stores/workspace-store";

export function EditorPane() {
  const activeNoteId = useWorkspaceStore((state) => state.activeNoteId);
  const note = useWorkspaceStore((state) => (state.activeNoteId ? state.notesById[state.activeNoteId] : null));
  const rightSidebarOpen = useWorkspaceStore((state) => state.rightSidebarOpen);
  const setRightSidebarOpen = useWorkspaceStore((state) => state.setRightSidebarOpen);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: "Start writing...",
      }),
    ],
    content: note?.content ?? "",
    editorProps: {
      attributes: {
        class: "mx-auto max-w-3xl px-10 py-10 text-[16px]",
      },
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    if (!editor || !note) {
      return;
    }

    if (editor.getHTML() !== note.content) {
      editor.commands.setContent(note.content);
    }
  }, [activeNoteId, editor, note]);

  return (
    <main className="flex min-w-0 flex-1 flex-col bg-obsidian-base">
      <div className="grid h-11 grid-cols-[1fr_auto_1fr] items-center px-4">
        <div className="flex items-center gap-3">
          <Button aria-label="Back" title="Back" className="h-7 w-7 px-0 text-obsidian-dim">
            <ArrowLeft className="h-[17px] w-[17px]" />
          </Button>
          <Button aria-label="Forward" title="Forward" className="h-7 w-7 px-0 text-obsidian-dim">
            <ArrowRight className="h-[17px] w-[17px]" />
          </Button>
        </div>
        <div className="text-[15px] font-semibold text-obsidian-faint">{note?.title ?? "新标签页"}</div>
        <div className="flex justify-end">
          <Button aria-label="More options" title="More options" className="h-7 w-7 px-0 text-obsidian-dim">
            <Ellipsis className="h-[18px] w-[18px]" />
          </Button>
        </div>
      </div>
      {note && (
        <div className="flex h-10 items-center justify-between border-y border-obsidian-line bg-obsidian-base px-3">
          <div className="flex items-center gap-1">
            <Button aria-label="Heading 1" title="Heading 1" className="h-7 w-7 px-0" onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}>
              <Heading1 className="h-4 w-4" />
            </Button>
            <Button aria-label="Heading 2" title="Heading 2" className="h-7 w-7 px-0" onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}>
              <Heading2 className="h-4 w-4" />
            </Button>
            <Button aria-label="Bold" title="Bold" className="h-7 w-7 px-0" onClick={() => editor?.chain().focus().toggleBold().run()}>
              <Bold className="h-4 w-4" />
            </Button>
            <Button aria-label="Italic" title="Italic" className="h-7 w-7 px-0" onClick={() => editor?.chain().focus().toggleItalic().run()}>
              <Italic className="h-4 w-4" />
            </Button>
            <Button aria-label="Bullet list" title="Bullet list" className="h-7 w-7 px-0" onClick={() => editor?.chain().focus().toggleBulletList().run()}>
              <List className="h-4 w-4" />
            </Button>
            <Button aria-label="Quote" title="Quote" className="h-7 w-7 px-0" onClick={() => editor?.chain().focus().toggleBlockquote().run()}>
              <Quote className="h-4 w-4" />
            </Button>
            <Button aria-label="Code block" title="Code block" className="h-7 w-7 px-0" onClick={() => editor?.chain().focus().toggleCodeBlock().run()}>
              <Code className="h-4 w-4" />
            </Button>
          </div>
          <Button
            aria-label={rightSidebarOpen ? "Collapse right sidebar" : "Expand right sidebar"}
            title={rightSidebarOpen ? "Collapse right sidebar" : "Expand right sidebar"}
            className="h-7 w-7 px-0"
            onClick={() => setRightSidebarOpen(!rightSidebarOpen)}
          >
            {rightSidebarOpen ? <PanelRightClose className="h-4 w-4" /> : <PanelRightOpen className="h-4 w-4" />}
          </Button>
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-auto">
        {note ? (
          <EditorContent editor={editor} />
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="-mt-16 flex w-72 flex-col items-center gap-5 text-[17px] font-bold text-obsidian-accent">
              <button className="flex items-center gap-2 hover:brightness-125" type="button">
                <FilePlus2 className="h-5 w-5" />
                创建新文件 (⌘ N)
              </button>
              <button className="flex items-center gap-2 hover:brightness-125" type="button">
                <FolderOpen className="h-5 w-5" />
                打开文件 (⌘ O)
              </button>
              <button className="flex items-center gap-2 hover:brightness-125" type="button">
                <X className="h-5 w-5" />
                关闭标签页
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
