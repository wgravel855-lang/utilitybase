"use client";

import { useEffect, useState } from "react";
import { Panel, Btn, Stat } from "./ui";

// Rows of [code, label, flexGrow]
const ROWS: [string, string, number][][] = [
  [["Escape","Esc",1],["F1","F1",1],["F2","F2",1],["F3","F3",1],["F4","F4",1],["F5","F5",1],["F6","F6",1],["F7","F7",1],["F8","F8",1],["F9","F9",1],["F10","F10",1],["F11","F11",1],["F12","F12",1]],
  [["Backquote","`",1],["Digit1","1",1],["Digit2","2",1],["Digit3","3",1],["Digit4","4",1],["Digit5","5",1],["Digit6","6",1],["Digit7","7",1],["Digit8","8",1],["Digit9","9",1],["Digit0","0",1],["Minus","-",1],["Equal","=",1],["Backspace","⌫",2]],
  [["Tab","Tab",1.5],["KeyQ","Q",1],["KeyW","W",1],["KeyE","E",1],["KeyR","R",1],["KeyT","T",1],["KeyY","Y",1],["KeyU","U",1],["KeyI","I",1],["KeyO","O",1],["KeyP","P",1],["BracketLeft","[",1],["BracketRight","]",1],["Backslash","\\",1.5]],
  [["CapsLock","Caps",1.8],["KeyA","A",1],["KeyS","S",1],["KeyD","D",1],["KeyF","F",1],["KeyG","G",1],["KeyH","H",1],["KeyJ","J",1],["KeyK","K",1],["KeyL","L",1],["Semicolon",";",1],["Quote","'",1],["Enter","Enter",2.2]],
  [["ShiftLeft","Shift",2.4],["KeyZ","Z",1],["KeyX","X",1],["KeyC","C",1],["KeyV","V",1],["KeyB","B",1],["KeyN","N",1],["KeyM","M",1],["Comma",",",1],["Period",".",1],["Slash","/",1],["ShiftRight","Shift",2.6]],
  [["ControlLeft","Ctrl",1.4],["MetaLeft","Meta",1.2],["AltLeft","Alt",1.2],["Space","Space",6],["AltRight","Alt",1.2],["MetaRight","Meta",1.2],["ControlRight","Ctrl",1.4]],
  [["ArrowLeft","←",1],["ArrowUp","↑",1],["ArrowDown","↓",1],["ArrowRight","→",1],["Insert","Ins",1],["Delete","Del",1],["Home","Home",1],["End","End",1],["PageUp","PgUp",1],["PageDown","PgDn",1]],
];

export default function KeyboardTester() {
  const [pressed, setPressed] = useState<Set<string>>(new Set());
  const [tested, setTested] = useState<Set<string>>(new Set());
  const [last, setLast] = useState<{ key: string; code: string; keyCode: number } | null>(null);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      e.preventDefault();
      setPressed((s) => new Set(s).add(e.code));
      setTested((s) => new Set(s).add(e.code));
      setLast({ key: e.key === " " ? "Space" : e.key, code: e.code, keyCode: e.keyCode });
    };
    const up = (e: KeyboardEvent) => {
      setPressed((s) => {
        const next = new Set(s);
        next.delete(e.code);
        return next;
      });
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  return (
    <Panel>
      <div className="grid grid-cols-3 gap-3">
        <Stat label="Key" value={last?.key ?? "—"} />
        <Stat label="Code" value={last?.code ?? "—"} />
        <Stat label="keyCode" value={last?.keyCode ?? "—"} />
      </div>

      <div className="mt-4 space-y-1.5 overflow-x-auto rounded-xl border border-border bg-bg p-3" aria-label="Visual keyboard">
        {ROWS.map((row, ri) => (
          <div key={ri} className="flex min-w-[560px] gap-1.5">
            {row.map(([code, label, grow]) => {
              const isDown = pressed.has(code);
              const wasTested = tested.has(code);
              return (
                <div
                  key={code}
                  style={{ flexGrow: grow, flexBasis: 0 }}
                  className={`flex h-9 items-center justify-center rounded-md border text-[11px] font-medium transition-colors ${
                    isDown
                      ? "border-accent bg-accent text-white"
                      : wasTested
                        ? "border-accent-border bg-accent-soft text-accent"
                        : "border-border bg-surface text-muted"
                  }`}
                >
                  {label}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Btn onClick={() => { setTested(new Set()); setLast(null); }}>Reset tested keys</Btn>
        <p className="font-mono text-xs text-muted">{tested.size} keys tested</p>
        <p className="text-xs text-muted">Hold several keys at once to check anti-ghosting. Some system keys (Fn, media keys) never reach the browser.</p>
      </div>
    </Panel>
  );
}
