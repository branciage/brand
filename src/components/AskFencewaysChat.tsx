import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

const STARTER_PROMPTS = [
  'What does the 10-year guarantee cover?',
  'Do you serve London and Manchester?',
  'Commercial 358 mesh & RAMS?',
  'How do quotations work?',
];

export function AskFencewaysChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: `Hello — I am the ${COMPANY_CONFIG.name} concept demo AI. Ask me about residential timber fencing, made-to-measure gates, commercial 358 mesh, or our London & Manchester offices.`,
    },
  ]);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, loading, open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await response.json().catch(() => null);
      if (response.ok && data?.reply) {
        setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'model',
            text:
              data?.error ||
              'Demo assistant unavailable momentarily. Genuine Fenceways enquiries can call 0208 243 8577 (London) or 0161 241 8739 (Manchester).',
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: 'Network interruption. Try one of the starter questions or check the Contact page.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Single Floating AI Button — Positioned cleanly above mobile bar */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="elev-float btn-latch fixed bottom-[70px] right-4 z-40 flex min-h-[48px] items-center gap-2.5 rounded-2xl border border-white/20 bg-[#26333B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5B2F2C] md:bottom-6 md:right-6"
          aria-label="Open Ask AI concept assistant"
          data-testid="ask-ai-trigger"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-xl bg-[#5B2F2C] text-white">
            <Bot className="h-4 w-4" aria-hidden="true" />
            <Sparkles
              className="absolute -right-1 -top-1 h-2.5 w-2.5 text-[#D7A27C]"
              aria-hidden="true"
            />
          </span>
          <span>Ask AI</span>
        </button>
      )}

      {/* Concept Demo AI Drawer */}
      {open && (
        <aside
          className="elev-float fixed bottom-2 right-2 z-50 flex h-[min(560px,84vh)] w-[calc(100vw-1rem)] flex-col overflow-hidden rounded-3xl border border-[#26333B]/20 bg-white sm:bottom-6 sm:right-6 sm:w-[390px]"
          aria-label="Ask AI Concept Assistant"
          data-testid="ask-ai-drawer"
        >
          <header className="flex items-center justify-between bg-[#26333B] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#5B2F2C]">
                <Bot className="h-4 w-4 text-white" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-sm font-semibold text-white">
                  Ask AI · Fenceways Assistant
                </h2>
                <p className="text-[11px] text-white/75">
                  Interactive Concept Demo · No Data Collected
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-white/80 hover:bg-white/10 hover:text-white"
              aria-label="Close Ask AI drawer"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          {/* Non-collection Demo Strip */}
          <div className="border-b border-[#E2E3E1] bg-[#EFEFEF] px-4 py-2 text-[11px] text-[#525860]">
            Concept demo only — please do not type personal contact details.
          </div>

          {/* Conversation */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F7F7F6] p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'rounded-br-sm bg-[#26333B] text-white'
                      : 'rounded-bl-sm border border-[#E2E3E1] bg-white text-[#181A1C]'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#E2E3E1] bg-white px-3.5 py-2.5 text-xs text-[#525860]">
                  Drafting response...
                </div>
              </div>
            )}

            {messages.length <= 2 && !loading && (
              <div className="pt-2">
                <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-[#525860]">
                  Quick questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="rounded-xl border border-[#E2E3E1] bg-white px-3 py-1.5 text-left text-xs text-[#26333B] transition-colors hover:border-[#5B2F2C]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#E2E3E1] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about fencing, gates or coverage..."
              className="min-h-[42px] flex-1 rounded-xl border border-[#E2E3E1] bg-[#F7F7F6] px-3.5 py-2 text-sm text-[#181A1C] focus:border-[#26333B] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-[#5B2F2C] text-white transition-colors hover:bg-[#492523] disabled:opacity-45"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
