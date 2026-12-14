export type OutputFormat = "jpg" | "png" | "webp";

// Avoid browser tab crashes from exceptionally large decoded images/canvas allocations.
export const MAX_IMAGE_PIXELS = 40_000_000;

export function assertImageDimensions(width: number, height: number): void {
  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width < 1 ||
    height < 1
  ) {
    throw new Error("This image has invalid dimensions.");
  }
  if (width * height > MAX_IMAGE_PIXELS) {
    throw new Error(
      "This image is too large to process safely in your browser. Please use an image under 40 megapixels."
    );
  }
}

export const FORMAT_MIME: Record<OutputFormat, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export const ACCEPTED_INPUT_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
];

export const ACCEPTED_INPUT_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
];

/**
 * Include extensions as well as MIME types. Some operating systems and
 * browsers report an empty or generic MIME type for otherwise valid images.
 */
export const ACCEPTED_INPUT_ATTRIBUTE = [
  ...ACCEPTED_INPUT_TYPES,
  ...ACCEPTED_INPUT_EXTENSIONS,
].join(",");

export type RejectedImageFile = {
  name: string;
  reason: string;
};

function fileExtension(fileName: string): string {
  const dotIndex = fileName.lastIndexOf(".");
  return dotIndex >= 0 ? fileName.slice(dotIndex).toLowerCase() : "";
}

export function isSupportedImageFile(file: Pick<File, "name" | "type">): boolean {
  const mimeType = file.type.trim().toLowerCase();
  return (
    ACCEPTED_INPUT_TYPES.includes(mimeType) ||
    ACCEPTED_INPUT_EXTENSIONS.includes(fileExtension(file.name))
  );
}

export function partitionSupportedImageFiles(
  files: Iterable<File>
): { accepted: File[]; rejected: RejectedImageFile[] } {
  const accepted: File[] = [];
  const rejected: RejectedImageFile[] = [];

  for (const file of files) {
    if (isSupportedImageFile(file)) {
      accepted.push(file);
    } else {
      rejected.push({
        name: file.name || "Unnamed file",
        reason:
          "Unsupported file type. Choose a JPG, PNG, WebP, or AVIF image.",
      });
    }
  }

  return { accepted, rejected };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(
    units.length - 1,
    Math.floor(Math.log(bytes) / Math.log(1024))
  );
  const value = bytes / Math.pow(1024, i);
  return `${value.toFixed(value < 10 && i > 0 ? 1 : 0)} ${units[i]}`;
}

export function compressionPercent(original: number, converted: number): number {
  if (original <= 0) return 0;
  const pct = ((original - converted) / original) * 100;
  return Math.round(pct);
}

export function sizeChangeLabel(original: number, converted: number): string {
  const percent = compressionPercent(original, converted);
  if (percent > 0) return `${percent}% smaller`;
  if (percent < 0) return `${Math.abs(percent)}% larger`;
  return "Same size";
}

export function extensionForBlob(blob: Pick<Blob, "type">): string {
  switch (blob.type) {
    case "image/jpeg":
    case "image/jpg":
      return "jpg";
    case "image/webp":
      return "webp";
    case "image/avif":
      return "avif";
    case "image/png":
    default:
      return "png";
  }
}

export function formatLabelForBlob(blob: Pick<Blob, "type">): string {
  const extension = extensionForBlob(blob);
  return extension === "jpg" ? "JPG" : extension.toUpperCase();
}

export function uniqueZipName(fileName: string, usedNames: Set<string>): string {
  const dotIndex = fileName.lastIndexOf(".");
  const baseName = dotIndex > 0 ? fileName.slice(0, dotIndex) : fileName;
  const extension = dotIndex > 0 ? fileName.slice(dotIndex) : "";
  let candidate = fileName;
  let suffix = 2;

  while (usedNames.has(candidate.toLowerCase())) {
    candidate = `${baseName} (${suffix})${extension}`;
    suffix += 1;
  }

  usedNames.add(candidate.toLowerCase());
  return candidate;
}

export type ConvertedImage = {
  blob: Blob;
  width: number;
  height: number;
  requestedFormat: OutputFormat;
  actualExtension: string;
  actualFormatLabel: string;
  formatChanged: boolean;
};

/**
 * Converts a single image file to the target format entirely on the client
 * using the Canvas API. The selected image file is processed locally rather
 * than uploaded to a ConvertImageNow conversion server.
 */
export function convertImage(
  file: File,
  format: OutputFormat,
  quality: number
): Promise<ConvertedImage> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement("canvas");
      try {
        assertImageDimensions(img.naturalWidth, img.naturalHeight);
      } catch (error) {
        URL.revokeObjectURL(objectUrl);
        reject(error);
        return;
      }

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("Your browser could not create an image canvas."));
        return;
      }

      // Fill white background for formats without alpha (e.g. converting to JPG)
      if (format === "jpg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.drawImage(img, 0, 0);

      const normalizedQuality = Math.min(100, Math.max(1, quality)) / 100;
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(objectUrl);
          if (!blob) {
            reject(
              new Error(
                "Conversion failed. Your browser could not encode this image."
              )
            );
            return;
          }

          const actualExtension = extensionForBlob(blob);
          resolve({
            blob,
            width: canvas.width,
            height: canvas.height,
            requestedFormat: format,
            actualExtension,
            actualFormatLabel: formatLabelForBlob(blob),
            formatChanged: actualExtension !== format,
          });
        },
        FORMAT_MIME[format],
        format === "png" ? undefined : normalizedQuality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(
        new Error(
          "Could not load this image. It may be corrupted, or your browser may not support this format."
        )
      );
    };

    img.src = objectUrl;
  });
}
