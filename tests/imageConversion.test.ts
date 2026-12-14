import assert from "node:assert/strict";
import test from "node:test";
import {
  assertImageDimensions,
  extensionForBlob,
  formatBytes,
  isSupportedImageFile,
  partitionSupportedImageFiles,
  sizeChangeLabel,
  uniqueZipName,
} from "../lib/imageConversion";

function fakeFile(name: string, type: string): File {
  return { name, type } as File;
}

test("supported image detection accepts MIME types and extension fallbacks", () => {
  assert.equal(isSupportedImageFile(fakeFile("photo.png", "image/png")), true);
  assert.equal(isSupportedImageFile(fakeFile("photo.JPG", "")), true);
  assert.equal(
    isSupportedImageFile(fakeFile("photo.webp", "application/octet-stream")),
    true
  );
  assert.equal(isSupportedImageFile(fakeFile("photo.heic", "image/heic")), false);
  assert.equal(isSupportedImageFile(fakeFile("notes.txt", "text/plain")), false);
});

test("unsupported files are partitioned with a visible reason", () => {
  const result = partitionSupportedImageFiles([
    fakeFile("ok.avif", "image/avif"),
    fakeFile("iphone.heic", "image/heic"),
  ]);

  assert.deepEqual(
    result.accepted.map((file) => file.name),
    ["ok.avif"]
  );
  assert.equal(result.rejected.length, 1);
  assert.match(result.rejected[0].reason, /Unsupported file type/);
});

test("dimension guard rejects invalid and oversized images", () => {
  assert.doesNotThrow(() => assertImageDimensions(6000, 4000));
  assert.throws(() => assertImageDimensions(0, 100), /invalid dimensions/);
  assert.throws(() => assertImageDimensions(10000, 5000), /40 megapixels/);
});

test("size labels distinguish smaller, larger, and unchanged outputs", () => {
  assert.equal(sizeChangeLabel(1000, 750), "25% smaller");
  assert.equal(sizeChangeLabel(1000, 1250), "25% larger");
  assert.equal(sizeChangeLabel(1000, 1000), "Same size");
});

test("blob extensions and ZIP names are deterministic", () => {
  assert.equal(extensionForBlob({ type: "image/jpeg" }), "jpg");
  assert.equal(extensionForBlob({ type: "image/webp" }), "webp");
  assert.equal(extensionForBlob({ type: "" }), "png");

  const used = new Set<string>();
  assert.equal(uniqueZipName("photo.jpg", used), "photo.jpg");
  assert.equal(uniqueZipName("photo.jpg", used), "photo (2).jpg");
  assert.equal(uniqueZipName("PHOTO.JPG", used), "PHOTO (3).JPG");
});

test("formatBytes handles empty and large values", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(1536), "1.5 KB");
  assert.equal(formatBytes(5 * 1024 * 1024), "5.0 MB");
});
