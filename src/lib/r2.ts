import "server-only";

import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

function env(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is missing from .env`);
  return value;
}

const extensions = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

// Gives the browser a short-lived link to send one photo straight to R2.
export async function createPhotoUpload(photo: {
  type: keyof typeof extensions;
  size: number;
}) {
  const client = new S3Client({
    region: "auto",
    endpoint: `https://${env("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: env("R2_ACCESS_KEY_ID"),
      secretAccessKey: env("R2_SECRET_ACCESS_KEY"),
    },
    requestChecksumCalculation: "WHEN_REQUIRED",
  });

  const key = `products/${crypto.randomUUID()}.${extensions[photo.type]}`;

  const uploadUrl = await getSignedUrl(
    client,
    new PutObjectCommand({
      Bucket: env("R2_BUCKET"),
      Key: key,
      ContentType: photo.type,
      ContentLength: photo.size,
    }),
    {
      expiresIn: 60,
      // R2 refuses the upload if the type or size is different.
      signableHeaders: new Set(["content-type", "content-length"]),
    },
  );

  return { uploadUrl, photoUrl: `${env("R2_PUBLIC_URL")}/${key}` };
}
