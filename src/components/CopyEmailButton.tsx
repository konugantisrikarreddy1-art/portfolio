"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useToast } from "@/components/ToastProvider";

interface CopyEmailButtonProps {
  className?: string;
  label?: string;
  showAddress?: boolean;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand below when clipboard API is blocked.
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return copied;
}

export function CopyEmailButton({
  className = "",
  label = "Copy Email",
  showAddress = false,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const success = await copyTextToClipboard(PROFILE.email);
    if (success) {
      setCopied(true);
      showToast("Email copied to clipboard", PROFILE.email);
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = setTimeout(() => {
        setCopied(false);
        resetTimerRef.current = null;
      }, 2200);
    } else {
      showToast("Copy email manually", PROFILE.email);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy email address ${PROFILE.email}`}
      className={`group inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3.5 py-2 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-emerald-500/40 hover:bg-zinc-900 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 ${className}`}
    >
      {copied ? (
        <Check className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
      ) : (
        <Copy
          className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-emerald-400"
          aria-hidden="true"
        />
      )}
      <span>{copied ? "Copied!" : showAddress ? PROFILE.email : label}</span>
    </button>
  );
}
