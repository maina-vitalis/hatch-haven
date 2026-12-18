import "server-only";

import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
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

function createClient() {
  return new S3Client({
    region: "auto",
    endpoint: `https://${env("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: env("R2_ACCESS_KEY_ID"),
      secretAccessKey: env("R2_SECRET_ACCESS_KEY"),
    },
    requestChecksumCalculation: "WHEN_REQUIRED",
  });
}

// Gives the browser a short-lived link to send one photo straight to R2.
export async function createPhotoUpload(photo: {
  type: keyof typeof extensions;
  size: number;
}) {
  const client = createClient();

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

// Deletes product photos from R2. Skips anything that is not in our bucket,
// such as the seed photos in /assets/.
export async function deletePhotos(urls: string[]) {
  const prefix = `${env("R2_PUBLIC_URL")}/`;
  const keys = urls
    .filter((url) => url.startsWith(`${prefix}products/`))
    .map((url) => url.slice(prefix.length));

  if (keys.length === 0) return;

  const client = createClient();
  const results = await Promise.allSettled(
    keys.map((key) =>
      client.send(
        new DeleteObjectCommand({ Bucket: env("R2_BUCKET"), Key: key }),
      ),
    ),
  );

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Could not delete photo from R2", result.reason);
    }
  }
}
