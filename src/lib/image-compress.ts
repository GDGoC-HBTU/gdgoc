type CompressOptions = {
  readonly maxSize: number;
  readonly square?: boolean;
  readonly quality?: number;
};

export async function compressImageToWebP(
  file: File,
  { maxSize, square = false, quality = 0.84 }: CompressOptions
): Promise<File> {
  const bitmap = await createImageBitmap(file);
  try {
    let sx = 0;
    let sy = 0;
    let sw = bitmap.width;
    let sh = bitmap.height;
    let dw = bitmap.width;
    let dh = bitmap.height;

    if (square) {
      const side = Math.min(bitmap.width, bitmap.height);
      sx = Math.floor((bitmap.width - side) / 2);
      sy = Math.floor((bitmap.height - side) / 2);
      sw = side;
      sh = side;
      dw = Math.min(side, maxSize);
      dh = dw;
    } else {
      const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
      dw = Math.max(1, Math.round(bitmap.width * scale));
      dh = Math.max(1, Math.round(bitmap.height * scale));
    }

    const canvas = document.createElement("canvas");
    canvas.width = dw;
    canvas.height = dh;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    ctx.drawImage(bitmap, sx, sy, sw, sh, 0, 0, dw, dh);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", quality)
    );

    if (!blob) return file;
    const baseName = file.name.replace(/\.[^.]+$/, "");
    return new File([blob], `${baseName}.webp`, { type: "image/webp" });
  } finally {
    bitmap.close();
  }
}
