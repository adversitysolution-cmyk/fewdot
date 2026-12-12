"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  return (
    <form
      noValidate
      className="mt-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(email)) return setState("error");
        setState("done");
      }}
    >
      <label htmlFor="notes-email" className="sr-only">Email address</label>
      <div className="flex gap-2">
        <input
          id="notes-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== "idle") setState("idle");
          }}
          placeholder="you@company.com"
          aria-invalid={state === "error"}
          aria-describedby="notes-msg"
          className="min-h-11 w-full min-w-0 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-indigo-200/50 focus:border-indigo-400 focus:outline-none"
        />
        <button type="submit" aria-label="Subscribe to Fewdot Notes" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-strong text-white transition-colors hover:bg-indigo-500">
          {state === "done" ? <Check aria-hidden className="size-4" /> : <ArrowRight aria-hidden className="size-4" />}
        </button>
      </div>
      <p id="notes-msg" role="status" className="mt-2 min-h-5 text-xs">
        {state === "error" && <span className="text-rose-300">Please enter a valid email address.</span>}
        {state === "done" && <span className="text-emerald-300">Thanks — you&apos;re on the list.</span>}
      </p>
    </form>
  );
}
