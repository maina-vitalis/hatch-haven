"use client";

import { useState } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  BoldIcon,
  Heading2Icon,
  Heading3Icon,
  ItalicIcon,
  ListIcon,
  ListOrderedIcon,
  Redo2Icon,
  TextQuoteIcon,
  Undo2Icon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { toRichText } from "@/lib/rich-text";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  name: string;
  defaultValue?: string;
  invalid?: boolean;
};

export function RichTextEditor({
  id,
  name,
  defaultValue = "",
  invalid,
}: Props) {
  const [html, setHtml] = useState(() => toRichText(defaultValue));

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        horizontalRule: false,
        link: { openOnClick: false },
      }),
    ],
    content: html,
    // The server has no editor, so build it in the browser only.
    immediatelyRender: false,
    editorProps: {
      attributes: {
        id,
        "aria-multiline": "true",
        "aria-invalid": String(!!invalid),
        class: "rich-text min-h-40 p-3 outline-none",
      },
    },
    onUpdate: ({ editor }) => setHtml(editor.isEmpty ? "" : editor.getHTML()),
  });

  const active = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor?.isActive("bold") ?? false,
      italic: editor?.isActive("italic") ?? false,
      h2: editor?.isActive("heading", { level: 2 }) ?? false,
      h3: editor?.isActive("heading", { level: 3 }) ?? false,
      bullets: editor?.isActive("bulletList") ?? false,
      numbers: editor?.isActive("orderedList") ?? false,
      quote: editor?.isActive("blockquote") ?? false,
      canUndo: editor?.can().undo() ?? false,
      canRedo: editor?.can().redo() ?? false,
    }),
  });

  const tools = [
    {
      label: "Bold",
      icon: BoldIcon,
      on: active?.bold,
      run: () => editor?.chain().focus().toggleBold().run(),
    },
    {
      label: "Italic",
      icon: ItalicIcon,
      on: active?.italic,
      run: () => editor?.chain().focus().toggleItalic().run(),
    },
    {
      label: "Heading",
      icon: Heading2Icon,
      on: active?.h2,
      run: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "Subheading",
      icon: Heading3Icon,
      on: active?.h3,
      run: () => editor?.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
      label: "Bullet list",
      icon: ListIcon,
      on: active?.bullets,
      run: () => editor?.chain().focus().toggleBulletList().run(),
    },
    {
      label: "Numbered list",
      icon: ListOrderedIcon,
      on: active?.numbers,
      run: () => editor?.chain().focus().toggleOrderedList().run(),
    },
    {
      label: "Quote",
      icon: TextQuoteIcon,
      on: active?.quote,
      run: () => editor?.chain().focus().toggleBlockquote().run(),
    },
  ];

  return (
    <div
      className={cn(
        "border bg-transparent focus-within:border-ring",
        invalid && "border-destructive",
      )}
    >
      <div
        role="toolbar"
        aria-label="Text formatting"
        aria-controls={id}
        className="flex flex-wrap gap-1 border-b p-1"
      >
        {tools.map(({ label, icon: Icon, on, run }) => (
          <Button
            key={label}
            type="button"
            variant={on ? "secondary" : "ghost"}
            size="icon"
            aria-label={label}
            aria-pressed={on}
            disabled={!editor}
            onClick={run}
          >
            <Icon />
          </Button>
        ))}
        <span className="mx-1 w-px self-stretch bg-border" />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Undo"
          disabled={!active?.canUndo}
          onClick={() => editor?.chain().focus().undo().run()}
        >
          <Undo2Icon />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Redo"
          disabled={!active?.canRedo}
          onClick={() => editor?.chain().focus().redo().run()}
        >
          <Redo2Icon />
        </Button>
      </div>

      <EditorContent editor={editor} />
      <input type="hidden" name={name} value={html} />
    </div>
  );
}
