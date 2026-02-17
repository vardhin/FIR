import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sttService, ttsService } from "@/services/speechServices";
import { chatBot } from "@/services/chatService";
import { LANGUAGES } from "@/config/constants";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function ChatSection({ onFIRReady }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [language, setLanguage] = useState("te-IN");
  const [hasStarted, setHasStarted] = useState(false);
  const [micPermission, setMicPermission] = useState("unknown"); // unknown | granted | denied

  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const sectionRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll chat to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, scrollToBottom]);

  // When chat section scrolls into view, auto-start the conversation
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 60%",
      onEnter: () => {
        if (!hasStarted) {
          startConversation();
        }
      },
      once: true,
    });
    return () => trigger.kill();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const startConversation = async () => {
    if (hasStarted) return;
    setHasStarted(true);
    chatBot.reset();
    chatBot.setLanguage(language);
    const greeting = chatBot.getGreeting();
    const msg = { role: "assistant", content: greeting.message, id: Date.now() };
    setMessages([msg]);

    // Speak it aloud
    await speakText(greeting.message);
  };

  const speakText = async (text) => {
    setIsSpeaking(true);
    await ttsService.speak(text, language);
    setIsSpeaking(false);
  };

  const stopSpeaking = () => {
    ttsService.stop();
    setIsSpeaking(false);
  };

  // ── Microphone ──
  const toggleListening = async () => {
    if (isListening) {
      sttService.stop();
      setIsListening(false);
      return;
    }

    // Stop TTS so it doesn't interfere
    stopSpeaking();

    // Check mic permission
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicPermission("granted");
    } catch {
      setMicPermission("denied");
      return;
    }

    sttService.setLanguage(language);
    sttService.onResult = (text) => {
      setInputText((prev) => (prev ? prev + " " + text : text));
      setInterimText("");
    };
    sttService.onInterim = (text) => setInterimText(text);
    sttService.onEnd = () => setIsListening(false);
    sttService.onError = () => setIsListening(false);
    sttService.onStart = () => setIsListening(true);

    const started = sttService.start();
    if (!started) {
      setMicPermission("denied");
    }
  };

  // ── Send message ──
  const handleSend = async () => {
    const text = inputText.trim();
    if (!text || isProcessing) return;

    if (isListening) { sttService.stop(); setIsListening(false); }
    stopSpeaking();

    const userMsg = { role: "user", content: text, id: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setInterimText("");
    setIsProcessing(true);

    // Small delay for natural feel
    await new Promise((r) => setTimeout(r, 600 + Math.random() * 600));

    const response = chatBot.getNextResponse(text);
    const botMsg = { role: "assistant", content: response.message, id: Date.now() + 1 };
    setMessages((prev) => [...prev, botMsg]);
    setIsProcessing(false);

    // Speak it
    await speakText(response.message);

    // If FIR is ready, pass it up
    if (response.firReport) {
      onFIRReady(response.firReport);
      // Scroll to report section after a beat
      setTimeout(() => {
        document.getElementById("report")?.scrollIntoView({ behavior: "smooth" });
      }, 800);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const handleLanguageChange = (code) => {
    setLanguage(code);
    sttService.setLanguage(code);
    ttsService.setLanguage(code);
    chatBot.setLanguage(code);
  };

  const handleNewFIR = () => {
    chatBot.reset();
    chatBot.setLanguage(language);
    setMessages([]);
    setHasStarted(false);
    onFIRReady(null);
    setTimeout(() => startConversation(), 200);
  };

  return (
    <section id="chat" ref={sectionRef} className="relative px-6 py-24">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <span className="mb-3 inline-block rounded-full bg-primary-500/10 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-primary-400">
            File Your FIR
          </span>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Tell us what happened
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-surface-400">
            Use the microphone to speak or type your responses below. The assistant will guide you.
          </p>
        </div>

        {/* Language selector */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                language === lang.code
                  ? "bg-primary-500/20 text-primary-300 ring-1 ring-primary-500/30"
                  : "glass-subtle text-surface-400 hover:text-white"
              )}
            >
              {lang.shortLabel}
            </button>
          ))}
        </div>

        {/* Chat container — glassmorphic curved rectangle */}
        <div
          ref={chatContainerRef}
          className="glass-card glow-indigo relative overflow-hidden rounded-3xl"
        >
          {/* Messages area */}
          <div className="h-[420px] overflow-y-auto px-5 py-5 sm:px-6">
            {!hasStarted && (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="mb-4 text-5xl">🎙️</div>
                <p className="text-sm text-surface-400">
                  Scroll here to start the conversation...
                </p>
              </div>
            )}

            <div className="space-y-4">
              {messages.map((msg) => (
                <ChatBubble key={msg.id} message={msg} onSpeak={() => speakText(msg.content)} />
              ))}

              {/* Typing indicator */}
              {isProcessing && (
                <div className="flex items-start gap-3">
                  <BotAvatar />
                  <div className="glass rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="typing-dot h-2 w-2 rounded-full bg-primary-400" />
                      <span className="typing-dot h-2 w-2 rounded-full bg-primary-400" />
                      <span className="typing-dot h-2 w-2 rounded-full bg-primary-400" />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input bar */}
          <div className="border-t border-white/[0.05] bg-white/[0.02] px-4 py-4">
            {/* Speaking indicator */}
            {isSpeaking && (
              <div className="mb-3 flex items-center gap-3 rounded-xl bg-primary-500/10 px-4 py-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 rounded-full bg-primary-400"
                      style={{
                        animation: `wave-bar 0.8s ${i * 0.1}s ease-in-out infinite alternate`,
                        height: "4px",
                      }}
                    />
                  ))}
                </div>
                <span className="text-xs text-primary-300">Assistant is speaking...</span>
                <button onClick={stopSpeaking} className="ml-auto text-xs text-surface-400 hover:text-white">
                  Stop
                </button>
              </div>
            )}

            {/* Interim text preview */}
            {interimText && (
              <div className="mb-2 rounded-lg bg-white/[0.03] px-3 py-2 text-xs text-surface-400 italic">
                🎙️ {interimText}...
              </div>
            )}

            {/* Mic denied warning */}
            {micPermission === "denied" && (
              <div className="mb-3 rounded-lg bg-danger/10 px-3 py-2 text-xs text-danger">
                ⚠️ Microphone access denied. Please allow microphone in browser settings, or type your response below.
              </div>
            )}

            <div className="flex items-end gap-3">
              {/* Mic button */}
              <button
                onClick={toggleListening}
                disabled={isProcessing || !hasStarted}
                className={cn(
                  "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-300",
                  isListening
                    ? "bg-danger text-white shadow-lg shadow-danger/30 scale-110"
                    : "glass text-surface-400 hover:text-white hover:bg-white/[0.06]",
                  (isProcessing || !hasStarted) && "opacity-40 cursor-not-allowed"
                )}
                title={isListening ? "Stop recording (tap to stop)" : "Tap to speak"}
              >
                {isListening && (
                  <>
                    <span className="pulse-ring absolute inset-0 rounded-2xl border-2 border-danger" />
                    <span className="pulse-ring absolute inset-0 rounded-2xl border-2 border-danger" style={{ animationDelay: "0.5s" }} />
                  </>
                )}
                <svg className="relative z-10 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  {isListening ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                  )}
                </svg>
              </button>

              {/* Label under mic */}
              {hasStarted && !isListening && !isProcessing && (
                <div className="absolute bottom-[4.5rem] left-6 text-[10px] text-surface-500">
                  Tap to speak
                </div>
              )}
              {isListening && (
                <div className="absolute bottom-[4.5rem] left-6 text-[10px] font-medium text-danger animate-pulse">
                  🔴 Recording... tap to stop
                </div>
              )}

              {/* Text input */}
              <div className="relative flex-1">
                <textarea
                  ref={inputRef}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    isListening
                      ? "Listening... speak now"
                      : hasStarted
                      ? "Type your response here..."
                      : "Conversation will start automatically..."
                  }
                  rows={1}
                  disabled={!hasStarted}
                  className="glass-input w-full resize-none rounded-2xl px-4 py-3 text-sm text-white placeholder-surface-500 outline-none disabled:opacity-40"
                  style={{ maxHeight: "100px" }}
                  onInput={(e) => {
                    e.target.style.height = "auto";
                    e.target.style.height = Math.min(e.target.scrollHeight, 100) + "px";
                  }}
                />
              </div>

              {/* Send button */}
              <button
                onClick={handleSend}
                disabled={!inputText.trim() || isProcessing || !hasStarted}
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-300",
                  inputText.trim()
                    ? "bg-primary-500 text-white shadow-lg shadow-primary-500/25 hover:bg-primary-400 active:scale-95"
                    : "glass text-surface-500 cursor-not-allowed"
                )}
                title="Send message"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Restart button */}
        {hasStarted && chatBot.isComplete && (
          <div className="mt-6 text-center">
            <button
              onClick={handleNewFIR}
              className="glass rounded-full px-6 py-2.5 text-sm font-medium text-surface-300 transition-all hover:bg-white/[0.06] hover:text-white"
            >
              ↻ File Another FIR
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Sub-components ─── */

function BotAvatar() {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500/15 text-primary-400">
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    </div>
  );
}

function UserAvatar() {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    </div>
  );
}

function ChatBubble({ message, onSpeak }) {
  const ref = useRef(null);
  const isBot = message.role === "assistant";

  useEffect(() => {
    gsap.fromTo(ref.current, { opacity: 0, y: 12, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out" });
  }, []);

  return (
    <div ref={ref} className={cn("flex items-start gap-3", !isBot && "flex-row-reverse")}>
      {isBot ? <BotAvatar /> : <UserAvatar />}
      <div className="group relative max-w-[85%]">
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm leading-relaxed",
            isBot
              ? "rounded-tl-sm glass text-surface-100"
              : "rounded-tr-sm bg-primary-500/20 text-primary-100 ring-1 ring-primary-500/20"
          )}
        >
          {message.content}
        </div>
        {isBot && (
          <button
            onClick={onSpeak}
            className="mt-1 flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] text-surface-500 opacity-0 transition-opacity group-hover:opacity-100 hover:text-primary-400"
            title="Read aloud"
          >
            🔊 Listen
          </button>
        )}
      </div>
    </div>
  );
}
