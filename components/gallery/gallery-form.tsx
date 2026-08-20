"use client";

import { useRef, useState, useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { submitMessage } from "@/app/actions/gallery";
import {
  GALLERY_MESSAGE_MAX_LENGTH,
  GALLERY_NAME_MAX_LENGTH,
  GALLERY_MOODS,
} from "@/lib/constants";

export function GalleryForm({ onPosted }: { onPosted?: () => void }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<string>("");

  function handleSubmit(formData: FormData) {
    formData.set("mood", selectedMood);
    startTransition(async () => {
      const result = await submitMessage(formData);
      if (result.status === "success") {
        setFeedback("Thanks — your note is in the queue for approval.");
        formRef.current?.reset();
        setSelectedMood("");
        onPosted?.();
      } else {
        setFeedback(result.message);
      }
    });
  }

  return (
    <form ref={formRef} action={handleSubmit} className="flex flex-col gap-4">
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <Input
        name="name"
        placeholder="name (optional)"
        maxLength={GALLERY_NAME_MAX_LENGTH}
      />
      <Textarea
        name="message"
        placeholder="leave a note..."
        maxLength={GALLERY_MESSAGE_MAX_LENGTH}
        required
        rows={3}
      />
      <div className="flex gap-2">
        {GALLERY_MOODS.map((mood) => (
          <Button
            key={mood}
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setSelectedMood(mood === selectedMood ? "" : mood)}
            aria-pressed={mood === selectedMood}
            className={`text-xl h-auto py-1 ${
              mood === selectedMood ? "border-warm-accent" : "border-transparent"
            }`}
          >
            {mood}
          </Button>
        ))}
      </div>
      <Button
        type="submit"
        variant="outline"
        disabled={isPending}
        className="font-terminal text-sm w-fit border-warm-ink/30 hover:border-warm-accent"
      >
        {isPending ? "posting..." : "sign the wall"}
      </Button>
      {feedback && (
        <p role="status" className="font-terminal text-sm opacity-70">
          {feedback}
        </p>
      )}
    </form>
  );
}
