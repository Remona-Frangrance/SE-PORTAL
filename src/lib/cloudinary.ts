import "server-only";
import crypto from "crypto";

function getEnvConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim() ?? "";
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim() ?? "";
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim() ?? "";
  return { cloudName, apiKey, apiSecret };
}

export function isCloudinaryConfigured(): boolean {
  const { cloudName, apiKey, apiSecret } = getEnvConfig();
  return Boolean(cloudName && apiKey && apiSecret);
}

function sha1Hex(raw: string): string {
  return crypto.createHash("sha1").update(raw).digest("hex");
}

export function signCloudinaryUpload(folder: string) {
  const { cloudName, apiKey, apiSecret } = getEnvConfig();
  if (!cloudName || !apiKey || !apiSecret) return null;

  const timestamp = Math.floor(Date.now() / 1000);
  // Alphabetical param order required by Cloudinary: folder, timestamp
  const toSign = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const signature = sha1Hex(toSign);

  return {
    cloudName,
    apiKey,
    timestamp,
    folder,
    signature,
  };
}

export async function destroyCloudinaryImage(publicId: string): Promise<void> {
  const { cloudName, apiKey, apiSecret } = getEnvConfig();
  if (!cloudName || !apiKey || !apiSecret || !publicId) return;

  const timestamp = Math.floor(Date.now() / 1000);
  const toSign = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
  const signature = sha1Hex(toSign);

  const form = new URLSearchParams();
  form.set("public_id", publicId);
  form.set("timestamp", String(timestamp));
  form.set("api_key", apiKey);
  form.set("signature", signature);

  await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`, {
    method: "POST",
    body: form,
  }).catch(() => undefined);
}

/** Transforms a Cloudinary image URL into a compact 480px JPEG thumbnail for PDFs. */
export function cloudinaryPdfThumbUrl(url: string): string {
  if (!url.includes("res.cloudinary.com/") || !url.includes("/image/upload/")) {
    return url;
  }
  return url.replace("/image/upload/", "/image/upload/w_480,q_60,f_jpg/");
}
