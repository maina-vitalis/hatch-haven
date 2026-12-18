"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import Image from "next/image";
import { Trash2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { requestPhotoUpload } from "../admin-actions";

const MAX_PHOTOS = 6;
const MAX_SIDE = 1600;

// Phone photos are often over 5 MB, so make them smaller before uploading.
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not available");
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("No image"))),
      "image/jpeg",
      0.85,
    ),
  );
}

async function upload(file: File) {
  const photo = await shrink(file);
  const { uploadUrl, photoUrl } = await requestPhotoUpload({
    type: photo.type,
    size: photo.size,
  });
  const response = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": photo.type },
    body: photo,
  });

  if (!response.ok) throw new Error(`Upload failed: ${response.status}`);
  return photoUrl;
}

type Props = {
  photos: string[];
  setPhotos: Dispatch<SetStateAction<string[]>>;
  uploading: boolean;
  setUploading: (uploading: boolean) => void;
  max?: number;
  label?: string;
  hint?: string;
};

export function PhotoPicker({
  photos,
  setPhotos,
  uploading,
  setUploading,
  max = MAX_PHOTOS,
  label = "Photos",
  hint = "The first photo is the main one in the store.",
}: Props) {
  const [error, setError] = useState("");

  async function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const files = [...(input.files ?? [])];
    input.value = "";

    if (photos.length + files.length > max) {
      setError(max === 1 ? "Choose one photo." : `Use up to ${max} photos.`);
      return;
    }

    setError("");
    setUploading(true);

    for (const file of files) {
      try {
        const url = await upload(file);
        setPhotos((current) => [...current, url]);
      } catch (cause) {
        console.error(cause);
        setError(`${file.name} could not be uploaded. Please try again.`);
      }
    }

    setUploading(false);
  }

  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor="photos">{label}</FieldLabel>
      {photos.length > 0 && (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {photos.map((url, index) => (
            <li key={url} className="relative aspect-square border bg-muted">
              <Image
                src={url}
                alt={`Photo ${index + 1}`}
                fill
                sizes="160px"
                className="object-cover"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={`Remove photo ${index + 1}`}
                className="absolute top-1 right-1"
                onClick={() =>
                  setPhotos((current) => current.filter((item) => item !== url))
                }
              >
                <Trash2Icon />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <Input
        id="photos"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple={max > 1}
        disabled={uploading || photos.length >= max}
        onChange={handleChange}
        className="h-10"
      />
      <p role="status" className="type-body-sm text-muted-foreground">
        {uploading ? "Uploading…" : hint}
      </p>
      {error && (
        <p role="alert" className="type-body-sm text-destructive">
          {error}
        </p>
      )}
    </Field>
  );
}
