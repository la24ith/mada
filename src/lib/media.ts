const VIDEO_EXT = [".mp4", ".webm", ".mov", ".m4v", ".ogv"];

export const isVideo = (url: string) => {
  const clean = url.split("?")[0].toLowerCase();
  return VIDEO_EXT.some((e) => clean.endsWith(e));
};

/** يطلب من Cloudinary نسخة محسّنة (صيغة وجودة تلقائيتان وعرض محدد) للصور فقط. */
export function optimized(url: string, width: number): string {
  const u = url.trim();
  if (isVideo(u) || !u.includes("res.cloudinary.com") || !u.includes("/image/upload/")) return u;
  return u.replace("/image/upload/", `/image/upload/f_auto,q_auto,w_${width}/`);
}
