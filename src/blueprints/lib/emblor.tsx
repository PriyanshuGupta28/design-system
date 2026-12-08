"use client";

import { useState, type KeyboardEvent } from "react";

import { Input } from "@/components";
import { CloseIcon } from "@/icons";
import { cn } from "@/lib/utils";

export interface Tag {
  id: string;
  text: string;
}

interface TagInputProps {
  tags: Tag[];
  setTags: (tags: Tag[]) => void;
  id?: string;
  placeholder?: string;
  activeTagIndex?: number | null;
  setActiveTagIndex?: (index: number | null) => void;
  inlineTags?: boolean;
  inputFieldPosition?: "top" | "bottom" | "inline";
  styleClasses?: {
    /** Wrapper used when tags sit inside the field (the default). */
    inlineTagsContainer?: string;
    input?: string;
    tag?: { body?: string; closeButton?: string };
    tagList?: { container?: string };
  };
}

/**
 * A small stand-in for the `emblor` TagInput (which has no React 19 release):
 * type and press Enter to add a tag, Backspace on an empty field removes the
 * last one, and each tag has a labelled remove button. Accepts the same props
 * the Origin examples pass; styling props are honoured where they apply.
 */
export function TagInput({
  tags,
  setTags,
  id,
  placeholder,
  inlineTags = true,
  inputFieldPosition = "bottom",
  styleClasses,
}: TagInputProps) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const text = draft.trim();
    if (!text || tags.some((tag) => tag.text.toLowerCase() === text.toLowerCase())) return;
    setTags([...tags, { id: crypto.randomUUID(), text }]);
    setDraft("");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      add();
    } else if (event.key === "Backspace" && !draft && tags.length) {
      setTags(tags.slice(0, -1));
    }
  };

  const list = (
    <ul className={cn("flex flex-wrap gap-1", styleClasses?.tagList?.container)}>
      {tags.map((tag) => (
        <li
          key={tag.id}
          className={cn(
            "relative inline-flex h-7 items-center rounded-md border border-input bg-background ps-2 pe-7 text-xs font-medium",
            styleClasses?.tag?.body,
          )}
        >
          {tag.text}
          <button
            type="button"
            aria-label={`Remove ${tag.text}`}
            onClick={() => setTags(tags.filter((t) => t.id !== tag.id))}
            className={cn(
              "absolute inset-y-0 end-0 flex w-7 items-center justify-center rounded-e-md text-muted-foreground hover:text-foreground",
              "focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring",
              styleClasses?.tag?.closeButton,
            )}
          >
            <CloseIcon className="size-3" />
          </button>
        </li>
      ))}
    </ul>
  );

  const input = (
    <Input
      id={id}
      value={draft}
      placeholder={placeholder}
      onChange={(event) => setDraft(event.target.value)}
      onKeyDown={onKeyDown}
      className={styleClasses?.input}
    />
  );

  if (inlineTags) {
    return (
      <div
        className={cn(
          "flex min-h-10 flex-wrap items-center gap-1 rounded-md border border-input bg-background p-1",
          "focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-ring",
          styleClasses?.inlineTagsContainer,
        )}
      >
        {tags.length ? list : null}
        <input
          id={id}
          value={draft}
          placeholder={placeholder}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          className={cn(
            "h-7 min-w-20 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-muted-foreground",
            styleClasses?.input,
          )}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {inputFieldPosition === "top" ? (
        <>
          {input}
          {list}
        </>
      ) : (
        <>
          {list}
          {input}
        </>
      )}
    </div>
  );
}
