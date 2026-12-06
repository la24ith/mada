"use client";
import { useRef, useState } from "react";

export type Status = "idle" | "sending" | "success" | "error";

/** يرسل إلى /api/forms/[type]، ويمنع الإرسال المتكرر أثناء المعالجة وبعد النجاح (REQ-12) */
export function useFormSubmit(type: string) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [serverFields, setServerFields] = useState<Record<string, string[]>>({});
  const lock = useRef(false);

  async function submit(values: Record<string, unknown>): Promise<boolean> {
    if (lock.current) return false;
    lock.current = true;
    setStatus("sending");
    setErrorCode(null);
    try {
      const res = await fetch(`/api/forms/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; fields?: Record<string, string[]> };
      if (res.ok && data.ok) {
        setStatus("success");
        return true; // يبقى القفل بعد النجاح
      }
      setStatus("error");
      setErrorCode(data.code ?? "server");
      setServerFields(data.fields ?? {});
    } catch {
      setStatus("error");
      setErrorCode("server");
    }
    lock.current = false;
    return false;
  }

  return { status, errorCode, serverFields, submit };
}
