"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

import { submitProduct } from "../admin-actions";
import { categoryLabels, sexLabels, speciesLabels } from "../labels";
import { productSchema } from "../product-schema";
import type { getProductForEdit } from "../queries";
import { PhotoPicker } from "./photo-picker";
import { RichTextEditor } from "@/components/rich-text-editor";

type Product = NonNullable<Awaited<ReturnType<typeof getProductForEdit>>>;
type Category = Product["category"];
type Errors = Record<string, string[] | undefined>;

export function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [category, setCategory] = useState<Category>(
    product?.category ?? "bird",
  );
  const [photos, setPhotos] = useState(product?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [pending, startTransition] = useTransition();
  const [formKey, setFormKey] = useState(0);

  const bird = product?.birdDetails;
  const eggs = product?.hatchingEggBatch;

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const input = {
      ...Object.fromEntries(formData),
      category,
      images: photos,
      isPublished: formData.has("isPublished"),
      isFeatured: formData.has("isFeatured"),
    };
    const result = productSchema.safeParse(input);

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      setFormError("Please fix the fields marked above.");
      return;
    }

    setErrors({});
    setFormError("");

    startTransition(async () => {
      const response = await submitProduct(
        input,
        product && { id: product.id, stockQty: product.stockQty },
      );

      if (response.error) {
        setFormError(response.error);
        return;
      }

      // Next keeps this page in memory, so clear it for the next product.
      if (!product) {
        form.reset();
        setPhotos([]);
        setCategory("bird");
      }

      router.push("/admin/products");
    });
  }

  function text(
    name: string,
    label: string,
    props: React.ComponentProps<typeof Input> = {},
  ) {
    return (
      <Field data-invalid={!!errors[name]}>
        <FieldLabel htmlFor={name}>{label}</FieldLabel>
        <Input
          id={name}
          name={name}
          aria-invalid={!!errors[name]}
          className="h-10"
          {...props}
        />
        <FieldError>{errors[name]?.[0]}</FieldError>
      </Field>
    );
  }

  function select(
    name: string,
    label: string,
    options: Record<string, string>,
    defaultValue?: string,
  ) {
    return (
      <Field>
        <FieldLabel htmlFor={name}>{label}</FieldLabel>
        <NativeSelect
          id={name}
          name={name}
          defaultValue={defaultValue}
          className="w-full"
        >
          {Object.entries(options).map(([value, optionLabel]) => (
            <NativeSelectOption key={value} value={value}>
              {optionLabel}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </Field>
    );
  }

  return (
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit}
      className="max-w-3xl border bg-card p-6"
    >
      <FieldGroup>
        {product ? (
          <p className="type-body-md text-muted-foreground">
            Category: {categoryLabels[category]}
          </p>
        ) : (
          <Field>
            <FieldLabel htmlFor="category">Category</FieldLabel>
            <NativeSelect
              id="category"
              value={category}
              onChange={(event) => setCategory(event.target.value as Category)}
              className="w-full"
            >
              {Object.entries(categoryLabels).map(([value, label]) => (
                <NativeSelectOption key={value} value={value}>
                  {label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
        )}

        <PhotoPicker
          photos={photos}
          setPhotos={setPhotos}
          uploading={uploading}
          setUploading={setUploading}
        />

        {text("name", "Name", { defaultValue: product?.name })}

        <Field data-invalid={!!errors.description}>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <RichTextEditor
            key={formKey}
            id="description"
            name="description"
            defaultValue={product?.description}
            invalid={!!errors.description}
          />
          <FieldError>{errors.description?.[0]}</FieldError>
        </Field>

        <div className="grid items-start gap-6 sm:grid-cols-3">
          {text("sku", "SKU", {
            defaultValue: product?.sku,
            placeholder: "HH-BRD-004",
          })}
          {text("priceKes", "Price (KES)", {
            type: "number",
            min: 1,
            defaultValue: product?.priceKes,
          })}
          {text("stockQty", "Stock", {
            type: "number",
            min: 0,
            defaultValue: product?.stockQty ?? 1,
          })}
        </div>

        {category !== "supply" && (
          <div className="grid items-start gap-6 sm:grid-cols-2">
            {select(
              "species",
              "Species",
              speciesLabels,
              bird?.species ?? eggs?.species,
            )}
            {text("breed", "Breed", {
              defaultValue: bird?.breed ?? eggs?.breed,
            })}
          </div>
        )}

        {category === "bird" && (
          <>
            <div className="grid items-start gap-6 sm:grid-cols-3">
              {select("sex", "Sex", sexLabels, bird?.sex)}
              {text("hatchedOn", "Hatched On (Optional)", {
                type: "date",
                defaultValue: bird?.hatchedOn ?? "",
              })}
              {text("ringNumber", "Ring Number (Optional)", {
                defaultValue: bird?.ringNumber ?? "",
              })}
            </div>
            {text("vaccinationNotes", "Vaccination Notes (Optional)", {
              defaultValue: bird?.vaccinationNotes ?? "",
            })}
          </>
        )}

        {category === "hatching_egg" && (
          <div className="grid items-start gap-6 sm:grid-cols-2">
            {text("collectedOn", "Collected On", {
              type: "date",
              defaultValue: eggs?.collectedAt.toLocaleDateString("sv-SE", {
                timeZone: "Africa/Nairobi",
              }),
            })}
            {text("minOrderEggs", "Minimum Order", {
              type: "number",
              min: 1,
              defaultValue: eggs?.minOrderEggs ?? 6,
            })}
            {text("incubationPeriodDays", "Incubation (Days)", {
              type: "number",
              min: 1,
              defaultValue: eggs?.incubationPeriodDays ?? 21,
            })}
            {text("fertilityGuaranteeDays", "Fertility Guarantee (Days)", {
              type: "number",
              min: 0,
              defaultValue: eggs?.fertilityGuaranteeDays ?? 7,
            })}
          </div>
        )}

        <label className="type-body-md flex items-center gap-3">
          <input
            type="checkbox"
            name="isPublished"
            defaultChecked={product?.isPublished ?? true}
            className="size-4 accent-primary"
          />
          Show in the store
        </label>

        <label className="type-body-md flex items-center gap-3">
          <input
            type="checkbox"
            name="isFeatured"
            defaultChecked={product?.isFeatured ?? false}
            className="size-4 accent-primary"
          />
          Feature on the home page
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
          {pending ? "Saving…" : product ? "Save Changes" : "Add Product"}
        </Button>
      </FieldGroup>
    </form>
  );
}
