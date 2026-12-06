import { notFound } from "next/navigation";

/** أي مسار غير معروف تحت اللغة يعرض صفحة 404 (REQ-01) */
export default function CatchAll() {
  notFound();
}
