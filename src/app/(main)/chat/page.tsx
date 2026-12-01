"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  MessageCircle, Search, Send, UserPlus, Loader2,
  ArrowLeft, CheckCheck, RefreshCw
} from "lucide-react";

type Member = {
  userId: string;
  user: {
    id: string;
    name: string;
    image: string | null;
    department: string | null;
  };
};

type Message = {
  id: string;
  content: string;
  senderId: string;
  createdAt: string;
  readAt: string | null;
  sender: {
    id: string;
    name: string;
    image: string | null;
  };
};

type Conversation = {
  id: string;
  title: string | null;
  isGroup: boolean;
  updatedAt: string;
  members: Member[];
  messages: Message[];
};

export default function ChatPage() {
  const session = authClient.useSession();
  const myId = session.data?.user?.id;

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [active, setActive] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [studentId, setStudentId] = useState("");
  const [showNewChat, setShowNewChat] = useState(false);
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const loadConversations = useCallback(async () => {
    try {
      const response = await fetch("/api/chat", { cache: "no-store" });
      const data = await response.json();

      if (response.ok) {
        setConversations(data.conversations || []);
      } else {
        setError(data.message || "চ্যাট লোড করা যায়নি।");
      }
    } catch {
      setError("সার্ভারের সঙ্গে সংযোগ করা যাচ্ছে না।");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMessages = useCallback(async (conversationId: string) => {
    setMessagesLoading(true);

    try {
      const response = await fetch(
        `/api/chat/${conversationId}/messages`,
        { cache: "no-store" }
      );
      const data = await response.json();

      if (response.ok) {
        setMessages(data.messages || []);
      } else {
        setError(data.message || "মেসেজ লোড করা যায়নি।");
      }
    } catch {
      setError("মেসেজ লোড করা যায়নি।");
    } finally {
      setMessagesLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    if (!active) return;

    loadMessages(active.id);

    const timer = window.setInterval(() => {
      loadMessages(active.id);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [active?.id, loadMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function startConversation(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const id = studentId.trim();
    if (!id) {
      setError("শিক্ষার্থীর User ID লিখুন।");
      return;
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: id }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "চ্যাট শুরু করা যায়নি।");
        return;
      }

      setShowNewChat(false);
      setStudentId("");
      await loadConversations();
      setActive(data.conversation);
      setMessages([]);
    } catch {
      setError("সার্ভারের সঙ্গে সংযোগ করা যাচ্ছে না।");
    }
  }

  async function sendMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!active || !text.trim() || sending) return;

    const content = text.trim();
    setSending(true);
    setError("");

    try {
      const response = await fetch(
        `/api/chat/${active.id}/messages`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "মেসেজ পাঠানো যায়নি।");
        return;
      }

      setMessages((previous) => [...previous, data.message]);
      setText("");
      loadConversations();
    } catch {
      setError("মেসেজ পাঠানো যায়নি।");
    } finally {
      setSending(false);
    }
  }

  function getOtherMember(conversation: Conversation) {
    return conversation.members.find((member) => member.userId !== myId)?.user;
  }

  function formatTime(value: string) {
    return new Date(value).toLocaleTimeString("bn-BD", {
      hour: "numeric",
      minute: "2-digit",
    });
  }

  if (session.isPending || loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-blue-700">
        <Loader2 className="animate-spin" size={34} />
      </div>
    );
  }

  if (!session.data?.user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <MessageCircle className="mx-auto text-blue-600" size={48} />
        <h1 className="mt-4 text-2xl font-bold text-slate-900">লগইন প্রয়োজন</h1>
        <p className="mt-2 text-slate-500">চ্যাট ব্যবহার করতে প্রথমে লগইন করুন।</p>
        <a href="/login" className="mt-6 inline-block rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white">
          লগইন করুন
        </a>
      </div>
    );
  }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-slate-50 px-3 py-5 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5">
          <p className="text-sm font-semibold text-blue-700">GUB MATE COMMUNITY</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            শিক্ষার্থী বার্তা
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            ক্যাম্পাসের বন্ধুদের সঙ্গে সরাসরি যোগাযোগ করো।
          </p>
        </div>

        {error && (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
            <button onClick={() => setError("")}>বন্ধ</button>
          </div>
        )}

        <div className="grid min-h-[650px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-[320px_1fr]">
          <aside className={`${active ? "hidden md:flex" : "flex"} flex-col border-r border-slate-200`}>
            <div className="border-b border-slate-100 p-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900">কথোপকথন</h2>
                <button
                  onClick={() => setShowNewChat(true)}
                  className="rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100"
                  title="নতুন চ্যাট"
                >
                  <UserPlus size={19} />
                </button>
              </div>
              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                <input
                  placeholder="চ্যাট খুঁজুন..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
                  onChange={(e) => {
                    const value = e.target.value.toLowerCase();
                    if (!value) {
                      loadConversations();
                      return;
                    }
                    setConversations((previous) =>
                      previous.filter((item) =>
                        getOtherMember(item)?.name.toLowerCase().includes(value)
                      )
                    );
                  }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {conversations.length === 0 ? (
                <div className="px-5 py-16 text-center">
                  <MessageCircle className="mx-auto text-slate-300" size={38} />
                  <p className="mt-3 text-sm font-semibold text-slate-700">এখনো কোনো চ্যাট নেই</p>
                  <p className="mt-1 text-xs text-slate-400">নতুন চ্যাট শুরু করো।</p>
                </div>
              ) : (
                conversations.map((conversation) => {
                  const other = getOtherMember(conversation);
                  const last = conversation.messages[0];

                  return (
                    <button
                      key={conversation.id}
                      onClick={() => {
                        setActive(conversation);
                        setError("");
                      }}
                      className={`flex w-full items-center gap-3 border-b border-slate-100 p-4 text-left transition hover:bg-blue-50 ${
                        active?.id === conversation.id ? "bg-blue-50" : ""
                      }`}
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-100 font-bold text-blue-700">
                        {other?.image ? (
                          <img src={other.image} alt="" className="h-full w-full object-cover" />
                        ) : (
                          other?.name?.charAt(0) || "G"
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-slate-900">
                          {other?.name || conversation.title || "GUB Student"}
                        </p>
                        <p className="mt-1 truncate text-xs text-slate-500">
                          {last?.content || "নতুন কথোপকথন"}
                        </p>
                      </div>
                      {last && (
                        <span className="text-[10px] text-slate-400">
                          {formatTime(last.createdAt)}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          <section className={`${active ? "flex" : "hidden md:flex"} min-w-0 flex-col`}>
            {active ? (
              <>
                <header className="flex items-center gap-3 border-b border-slate-100 p-4">
                  <button
                    onClick={() => setActive(null)}
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-blue-100 font-bold text-blue-700">
                    {getOtherMember(active)?.image ? (
                      <img src={getOtherMember(active)?.image || ""} alt="" className="h-full w-full object-cover" />
                    ) : (
                      getOtherMember(active)?.name?.charAt(0) || "G"
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-bold text-slate-900">
                      {getOtherMember(active)?.name || active.title || "GUB Student"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {getOtherMember(active)?.department || "GUB Student"}
                    </p>
                  </div>
                  <button onClick={() => loadMessages(active.id)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" title="Refresh">
                    <RefreshCw size={17} />
                  </button>
                </header>

                <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/70 p-4 sm:p-6">
                  {messagesLoading && messages.length === 0 ? (
                    <div className="flex justify-center py-16 text-blue-700">
                      <Loader2 className="animate-spin" size={28} />
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="py-20 text-center">
                      <MessageCircle className="mx-auto text-slate-300" size={42} />
                      <p className="mt-3 text-sm text-slate-500">কথোপকথন শুরু করতে প্রথম মেসেজ পাঠাও।</p>
                    </div>
                  ) : (
                    messages.map((message) => {
                      const mine = message.senderId === myId;

                      return (
                        <div key={message.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                          <div className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[70%] ${
                            mine
                              ? "rounded-br-sm bg-blue-700 text-white"
                              : "rounded-bl-sm border border-slate-200 bg-white text-slate-800"
                          }`}>
                            <p className="whitespace-pre-wrap break-words text-sm leading-6">{message.content}</p>
                            <div className={`mt-2 flex items-center justify-end gap-1 text-[10px] ${
                              mine ? "text-blue-100" : "text-slate-400"
                            }`}>
                              {formatTime(message.createdAt)}
                              {mine && <CheckCheck size={13} className={message.readAt ? "text-cyan-200" : ""} />}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={bottomRef} />
                </div>

                <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-slate-100 bg-white p-3 sm:p-4">
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    maxLength={5000}
                    placeholder="তোমার মেসেজ লেখো..."
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                  <button
                    disabled={!text.trim() || sending}
                    type="submit"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white transition hover:bg-blue-800 disabled:opacity-50"
                  >
                    {sending ? <Loader2 className="animate-spin" size={19} /> : <Send size={19} />}
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
                <div className="rounded-3xl bg-blue-50 p-6 text-blue-700">
                  <MessageCircle size={48} />
                </div>
                <h2 className="mt-5 text-xl font-bold text-slate-900">GUB MATE Chat</h2>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  বাম পাশ থেকে একটি কথোপকথন নির্বাচন করো অথবা নতুন চ্যাট শুরু করো।
                </p>
                <button
                  onClick={() => setShowNewChat(true)}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  <UserPlus size={17} /> নতুন চ্যাট
                </button>
              </div>
            )}
          </section>
        </div>

        {showNewChat && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <h2 className="text-xl font-bold text-slate-900">নতুন ব্যক্তিগত চ্যাট</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                শিক্ষার্থীর User ID দিয়ে কথোপকথন শুরু করো। Student Directory থেকে শিক্ষার্থীর প্রোফাইলের ID পাওয়া যাবে।
              </p>
              <form onSubmit={startConversation} className="mt-5 space-y-4">
                <input
                  required
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="শিক্ষার্থীর User ID"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowNewChat(false)} className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700">
                    বাতিল
                  </button>
                  <button type="submit" className="flex-1 rounded-xl bg-blue-700 py-3 text-sm font-semibold text-white hover:bg-blue-800">
                    চ্যাট শুরু
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}