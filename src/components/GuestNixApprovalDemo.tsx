"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface GuestNixApprovalDemoProps {
  variant?: string;
}

type CodeChoice = null | "4829#" | "7714#";

export function GuestNixApprovalDemo({ variant = "studio-index" }: GuestNixApprovalDemoProps) {
  const [doorCode, setDoorCode] = useState<CodeChoice>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [approved, setApproved] = useState(false);

  const isPrint = variant === "print" || variant === "print-full" || variant === "studio-index";
  const isFaizsi = variant === "faizsi";
  const isCarbon = variant === "carbon";
  const isBentoOS = variant === "bento-os" || variant === "modern-studio";
  const isStone = variant === "stone";
  const isGraphic = variant === "graphic";
  const isDark = isCarbon || isBentoOS;

  const shellClass = isPrint
    ? "bg-[#f4f4f2] text-[#1c1c1b]"
    : isGraphic
      ? "bg-[#F7F4EC] border-2 border-[#111111] text-[#111111] shadow-[6px_6px_0_#111111]"
      : isFaizsi
        ? "bg-white border border-[#E5E5E5] text-[#111111] rounded-lg"
        : isCarbon
          ? "bg-[#16181D] border border-white/[0.1] text-[#F4F4F2] rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          : isBentoOS
            ? "bg-[#181A20] border border-white/[0.1] text-[#F5F5F7] rounded-xl"
            : isStone
              ? "bg-white border border-black/[0.09] text-[#131416] rounded-xl"
              : "bg-white border border-black/10 text-[#18181B] rounded-xl shadow-sm";

  const borderMuted = isPrint
    ? "border-[#d9d9d6]"
    : isGraphic
      ? "border-[#111111]"
      : isFaizsi
        ? "border-[#E5E5E5]"
        : isDark
          ? "border-white/[0.09]"
          : "border-black/[0.08]";

  const textMuted = isPrint
    ? "text-[#5b5b57]"
    : isGraphic
      ? "text-[#111111]/70"
      : isFaizsi
        ? "text-[#666666]"
        : isDark
          ? "text-[#8E929C]"
          : "text-[#62646A]";

  const blankTokenClass = doorCode
    ? isPrint
      ? "border-b border-[#293e83] bg-white text-[#293e83] px-1.5 py-0.5 font-mono text-xs"
      : isGraphic
        ? "bg-[#FFD84D] border-2 border-[#111111] text-[#111111] px-2 py-0.5 font-mono text-xs font-semibold"
        : isFaizsi
          ? "bg-[#10B981]/10 border border-[#10B981]/40 text-[#059669] px-2 py-0.5 rounded font-mono text-xs font-medium"
          : isCarbon
            ? "bg-[#FF5500]/15 border border-[#FF5500]/50 text-[#FF7A33] px-2 py-0.5 rounded font-mono text-xs font-medium"
            : isBentoOS
              ? "bg-emerald-400/15 border border-emerald-400/40 text-emerald-300 px-2 py-0.5 rounded-md font-mono text-xs"
              : isStone
                ? "bg-[#154734]/10 border border-[#154734]/40 text-[#154734] px-2 py-0.5 rounded font-mono text-xs font-medium"
                : "bg-[#F2F2F4] text-[#0A0A0B] px-2 py-0.5 rounded-md font-mono text-xs border border-black/10"
    : isPrint
      ? "border-b border-dotted border-[#293e83] text-[#293e83] px-1 font-mono text-xs cursor-pointer"
      : isGraphic
        ? "bg-[#FFD84D]/50 border-2 border-dashed border-[#111111] text-[#111111] px-2 py-0.5 font-mono text-xs font-semibold cursor-pointer"
        : isFaizsi
          ? "border border-dashed border-[#10B981] bg-[#10B981]/5 text-[#059669] px-2 py-0.5 rounded font-mono text-xs cursor-pointer"
          : isCarbon
            ? "border border-dashed border-[#FF5500] bg-[#FF5500]/10 text-[#FF6B24] px-2 py-0.5 rounded font-mono text-xs cursor-pointer"
            : isBentoOS
              ? "border border-dashed border-white/45 bg-white/[0.05] text-white px-2 py-0.5 rounded-md font-mono text-xs cursor-pointer"
              : isStone
                ? "border border-dashed border-[#154734] bg-[#154734]/5 text-[#154734] px-2 py-0.5 rounded font-mono text-xs cursor-pointer"
                : "border border-dashed border-black/40 bg-black/[0.03] text-[#0A0A0B] px-2 py-0.5 rounded-md font-mono text-xs cursor-pointer";

  const valuePillClass = isPrint
    ? "bg-white border border-[#d9d9d6] px-1.5 py-0.5 font-mono text-xs"
    : isGraphic
      ? "bg-white border border-[#111111] px-1.5 py-0.5 font-mono text-xs"
      : isFaizsi
        ? "bg-[#FAFAFA] border border-[#E5E5E5] px-2 py-0.5 rounded font-mono text-xs"
        : isDark
          ? "bg-white/[0.06] border border-white/[0.1] px-2 py-0.5 rounded font-mono text-xs"
          : "bg-[#F2F0EB] border border-black/[0.08] px-2 py-0.5 rounded font-mono text-xs";

  const primaryBtnClass = !doorCode
    ? isDark
      ? "bg-white/10 text-white/35 cursor-not-allowed rounded-lg"
      : isPrint
        ? "bg-[#d9d9d6] text-[#5b5b57] cursor-not-allowed"
        : isGraphic
          ? "bg-black/10 text-black/40 border-2 border-black/20 cursor-not-allowed"
          : isFaizsi
            ? "bg-black/10 text-black/40 cursor-not-allowed rounded-[4px]"
            : "bg-black/10 text-black/40 cursor-not-allowed rounded-lg"
    : isPrint
      ? "bg-[#293e83] text-white hover:bg-[#1c1c1b] cursor-pointer"
      : isGraphic
        ? "bg-[#1B3BFA] text-white border-2 border-[#111111] hover:bg-[#111111] cursor-pointer font-semibold"
        : isFaizsi
          ? "bg-[#10B981] text-white hover:bg-[#059669] rounded-[4px] cursor-pointer font-medium"
          : isCarbon
            ? "bg-[#FF5500] text-white hover:bg-[#FF6A1A] rounded-lg cursor-pointer font-medium"
            : isBentoOS
              ? "bg-white text-[#101114] hover:bg-emerald-300 rounded-lg cursor-pointer font-medium"
              : isStone
                ? "bg-[#154734] text-white hover:bg-[#0E3325] rounded-lg cursor-pointer font-medium"
                : "bg-[#18181B] text-white hover:bg-black/85 rounded-lg cursor-pointer";

  const handleSelectCode = (code: Exclude<CodeChoice, null>) => {
    setDoorCode(code);
    setPickerOpen(false);
  };

  const handleReset = () => {
    setApproved(false);
    setDoorCode(null);
    setPickerOpen(false);
  };

  return (
    <div className={`${shellClass} transition-colors`}>
      <div className={`px-5 py-3 border-b ${borderMuted} flex flex-wrap items-center justify-between gap-2`}>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-[#EC4899] shrink-0" />
          <span className="uppercase tracking-wider">Guest Experience Agent</span>
          <span className={textMuted}>· Loft 4 / Aiko S.</span>
        </div>
        <span className={`text-[11px] font-mono ${textMuted}`}>
          {approved ? "Dispatched" : doorCode ? "Ready to approve" : "1 blank required"}
        </span>
      </div>

      <div className={`px-5 py-3 border-b ${borderMuted} text-xs sm:text-sm ${textMuted}`}>
        <span className="font-mono text-[11px] uppercase tracking-wider mr-2 opacity-75">
          Guest:
        </span>
        &ldquo;Hi! Our train arrives early — can we drop our bags at 11:30 AM?&rdquo;
      </div>

      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          {!approved ? (
            <motion.div
              key="draft"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              <p className="text-sm sm:text-base leading-relaxed">
                Hi Aiko — Maria finishes turnover at{" "}
                <span className={valuePillClass}>11:15 AM</span>, so early bag drop at{" "}
                <span className={valuePillClass}>11:30 AM</span> works. Use side gate keypad code{" "}
                <button
                  type="button"
                  onClick={() => setPickerOpen((prev) => !prev)}
                  className={blankTokenClass}
                >
                  {doorCode ? doorCode : "[Door code]"}
                </button>{" "}
                when you arrive.
              </p>

              <AnimatePresence>
                {pickerOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`p-3 border ${borderMuted} flex flex-wrap items-center gap-2 text-xs ${
                        isGraphic
                          ? "bg-[#FFD84D]/35"
                          : isPrint
                            ? "bg-white"
                            : isDark
                              ? "bg-white/[0.03] rounded-lg"
                              : "rounded-lg bg-[#FAFAFA]"
                      }`}
                    >
                      <span className={`font-mono ${textMuted} mr-1`}>Select pin:</span>
                      <button
                        type="button"
                        onClick={() => handleSelectCode("4829#")}
                        className={`px-2.5 py-1 border ${borderMuted} font-mono cursor-pointer hover:opacity-80 ${
                          isGraphic || isPrint ? "bg-white" : isDark ? "bg-white/10 rounded" : "rounded bg-white"
                        }`}
                      >
                        4829# (Loft 4 Verified)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectCode("7714#")}
                        className={`px-2.5 py-1 border ${borderMuted} font-mono cursor-pointer hover:opacity-80 ${
                          isGraphic || isPrint ? "bg-white" : isDark ? "bg-white/10 rounded" : "rounded bg-white"
                        }`}
                      >
                        7714# (Single-use)
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className={`pt-4 border-t ${borderMuted} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
                <span className={`text-xs ${textMuted}`}>
                  {doorCode
                    ? "One action: approve and send via Channel Inbox."
                    : "Blocked: tap [Door code] above. Agents never guess access pins."}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  {doorCode && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className={`px-3 py-1.5 text-xs font-medium border ${borderMuted} ${textMuted} cursor-pointer ${
                        isGraphic || isPrint ? "" : isFaizsi ? "rounded-[4px]" : "rounded-lg"
                      }`}
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={!doorCode}
                    onClick={() => setApproved(true)}
                    className={`px-4 py-1.5 text-xs transition-colors ${primaryBtnClass}`}
                  >
                    Approve &amp; send
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="sent"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="text-sm font-medium">
                  Approved by Manager · Dispatched via Channel Inbox
                </div>
                <div className={`text-xs font-mono ${textMuted}`}>
                  Audit #4821 · Door code {doorCode} supplied by operator (0 guesses)
                </div>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className={`px-3 py-1.5 text-xs font-mono border ${borderMuted} cursor-pointer self-start sm:self-auto ${
                  isGraphic || isPrint ? "" : isFaizsi ? "rounded-[4px]" : "rounded-lg"
                }`}
              >
                Reset
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
