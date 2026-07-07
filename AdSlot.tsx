"use client";

import dynamic from "next/dynamic";
import { useEffect, type ComponentType } from "react";
import { recordRecentTool } from "@/lib/storage";
import { track } from "@/lib/analytics";

const ColorScreen = dynamic(() => import("./ColorScreen"), { ssr: false });

const registry: Record<string, ComponentType> = {
  "white-screen": () => <ColorScreen color="#FFFFFF" name="White Screen" />,
  "black-screen": () => <ColorScreen color="#000000" name="Black Screen" />,
  "red-screen": () => <ColorScreen color="#FF0000" name="Red Screen" />,
  "green-screen": () => <ColorScreen color="#00FF00" name="Green Screen" />,
  "blue-screen": () => <ColorScreen color="#0000FF" name="Blue Screen" />,
  "fullscreen-color": () => <ColorScreen color="#0F766E" name="Fullscreen Color" pickable />,
  "dead-pixel-test": dynamic(() => import("./DeadPixelTest"), { ssr: false }),
  "screen-resolution-checker": dynamic(() => import("./ScreenResolution"), { ssr: false }),
  "keyboard-tester": dynamic(() => import("./KeyboardTester"), { ssr: false }),
  "mouse-tester": dynamic(() => import("./MouseTester"), { ssr: false }),
  "microphone-tester": dynamic(() => import("./MicTester"), { ssr: false }),
  "webcam-tester": dynamic(() => import("./WebcamTester"), { ssr: false }),
  "speaker-test": dynamic(() => import("./SpeakerTest"), { ssr: false }),
  "refresh-rate-test": dynamic(() => import("./RefreshRateTest"), { ssr: false }),
  "word-counter": dynamic(() => import("./TextStats").then((m) => m.WordCounter), { ssr: false }),
  "character-counter": dynamic(() => import("./TextStats").then((m) => m.CharacterCounter), { ssr: false }),
  "case-converter": dynamic(() => import("./CaseConverter"), { ssr: false }),
  "remove-duplicate-lines": dynamic(() => import("./TextUtils").then((m) => m.DedupeLines), { ssr: false }),
  "remove-line-breaks": dynamic(() => import("./TextUtils").then((m) => m.RemoveLineBreaks), { ssr: false }),
  "text-reverser": dynamic(() => import("./TextUtils").then((m) => m.TextReverser), { ssr: false }),
  "image-resizer": dynamic(() => import("./ImageResizer"), { ssr: false }),
  "image-compressor": dynamic(() => import("./ImageCompressor"), { ssr: false }),
  "color-picker": dynamic(() => import("./ColorPicker"), { ssr: false }),
  "percentage-calculator": dynamic(() => import("./PercentageCalculator"), { ssr: false }),
  "aspect-ratio-calculator": dynamic(() => import("./AspectRatioCalculator"), { ssr: false }),
  "password-generator": dynamic(() => import("./PasswordGenerator"), { ssr: false }),
  "random-number-generator": dynamic(() => import("./RandomNumber"), { ssr: false }),
  "uuid-generator": dynamic(() => import("./UuidGenerator"), { ssr: false }),
  "random-name-picker": dynamic(() => import("./NamePicker"), { ssr: false }),
  "json-formatter": dynamic(() => import("./JsonFormatter"), { ssr: false }),
  "base64-encoder-decoder": dynamic(() => import("./Base64Tool"), { ssr: false }),
  "url-encoder-decoder": dynamic(() => import("./UrlEncoder"), { ssr: false }),
  "timestamp-converter": dynamic(() => import("./TimestampConverter"), { ssr: false }),
  stopwatch: dynamic(() => import("./Stopwatch"), { ssr: false }),
  "countdown-timer": dynamic(() => import("./CountdownTimer"), { ssr: false }),
};

export function ToolLoader({ slug }: { slug: string }) {
  useEffect(() => {
    recordRecentTool(slug);
    track("tool_used", { tool: slug });
  }, [slug]);

  const Tool = registry[slug];
  if (!Tool) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-muted">
        This tool couldn&apos;t be loaded. Please refresh the page or report the issue below.
      </div>
    );
  }
  return <Tool />;
}
