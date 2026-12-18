"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";

import { RichTextEditor } from "@/components/rich-text-editor";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PhotoPicker } from "@/features/catalog/components/photo-picker";

import { submitPost } from "../admin-actions";
import { postSchema } from "../post-schema";
import type { getPostForEdit } from "../queries";

type Post = NonNullable<Awaited<ReturnType<typeof getPostForEdit>>>;
type Errors = Record<string, string[] | undefined>;

export function PostForm({ post }: { post?: Post }) {
  const router = useRouter();
  const [cover, setCover] = useState(post?.coverImage ? [post.coverImage] : []);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const input = {
      ...Object.fromEntries(formData),
      coverImage: cover[0] ?? null,
      isPublished: formData.has("isPublished"),
    };
    const result = postSchema.safeParse(input);

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      setFormError("Please fix the fields marked above.");
      return;
    }

    setErrors({});
    setFormError("");

    startTransition(async () => {
      const response = await submitPost(input, post?.id);

      if (response.error) {
        setFormError(response.error);
        return;
      }

      router.push("/admin/blog");
    });
  }

  return (
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit}
      className="max-w-3xl border bg-card p-6"
    >
      <FieldGroup>
        <PhotoPicker
          photos={cover}
          setPhotos={setCover}
          uploading={uploading}
          setUploading={setUploading}
          max={1}
          label="Cover Photo (Optional)"
          hint="Shown at the top of the post and on the blog page."
        />

        <Field data-invalid={!!errors.title}>
          <FieldLabel htmlFor="title">Title</FieldLabel>
          <Input
            id="title"
            name="title"
            defaultValue={post?.title}
            aria-invalid={!!errors.title}
            className="h-10"
          />
          <FieldError>{errors.title?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!errors.excerpt}>
          <FieldLabel htmlFor="excerpt">Summary</FieldLabel>
          <Textarea
            id="excerpt"
            name="excerpt"
            rows={3}
            defaultValue={post?.excerpt}
            aria-invalid={!!errors.excerpt}
          />
          <FieldDescription>
            One or two sentences. Shown on the blog page and in link previews.
          </FieldDescription>
          <FieldError>{errors.excerpt?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!errors.content}>
          <FieldLabel htmlFor="content">Post</FieldLabel>
          <RichTextEditor
            id="content"
            name="content"
            defaultValue={post?.content}
            invalid={!!errors.content}
          />
          <FieldError>{errors.content?.[0]}</FieldError>
        </Field>

        <label className="type-body-md flex items-center gap-3">
          <input
            type="checkbox"
            name="isPublished"
            defaultChecked={!!post?.publishedAt}
            className="size-4 accent-primary"
          />
          Publish on the blog
        </label>

        {formError && (
          <p role="alert" className="type-body-sm text-destructive">
            {formError}
          </p>
        )}

        <Button
          type="submit"
          className="h-11 w-full sm:w-fit"
          disabled={pending || uploading}
        >
          {pending ? "Saving…" : post ? "Save Changes" : "Create Post"}
        </Button>
      </FieldGroup>
    </form>
  );
}
