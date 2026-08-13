"use client";

import { useState, type FormEvent } from "react";
import { Download, Lock, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ApkDownloadButtonProps = {
  slug: string;
  appTitle: string;
};

export function ApkDownloadButton({ slug, appTitle }: ApkDownloadButtonProps) {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function closeModal() {
    setOpen(false);
    setPassword("");
    setError(null);
    setLoading(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/apk-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, password }),
      });

      const data = (await res.json()) as { url?: string; error?: string };

      if (!res.ok || !data.url) {
        setError(data.error ?? "Unable to unlock download.");
        setLoading(false);
        return;
      }

      // Open only after password check — URL never sits in public page HTML.
      window.location.assign(data.url);
      closeModal();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <>
      <Button size="lg" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        <Lock className="size-4" />
        Download APK
      </Button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apk-download-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="w-full max-w-md rounded-[1.5rem] border border-white/10 bg-[#0b1220] p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-accent uppercase">
                  Protected download
                </p>
                <h2
                  id="apk-download-title"
                  className="mt-2 font-heading text-xl font-semibold text-foreground"
                >
                  Unlock {appTitle} APK
                </h2>
                <p className="mt-2 text-sm text-muted">
                  This build is confidential. Enter the access password shared with you.
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full p-2 text-muted transition hover:bg-white/5 hover:text-foreground"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="apk-password">Password</Label>
                <Input
                  id="apk-password"
                  type="password"
                  autoComplete="current-password"
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter download password"
                  required
                />
              </div>

              {error ? (
                <p className="text-sm text-red-400" role="alert">
                  {error}
                </p>
              ) : null}

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={closeModal} disabled={loading}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading || !password}>
                  {loading ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
                  {loading ? "Checking…" : "Unlock & download"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
