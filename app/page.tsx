"use client";

import { useEffect, useState } from "react";

type Entry = {
  id: number;
  content: string;
  created_at: string;
};

function dayKey(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric", weekday: "short" });
}

function timeLabel(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" });
}

function groupByDay(entries: Entry[]): [string, Entry[]][] {
  const groups = new Map<string, Entry[]>();
  for (const entry of entries) {
    const key = dayKey(entry.created_at);
    const list = groups.get(key) ?? [];
    list.push(entry);
    groups.set(key, list);
  }
  return Array.from(groups.entries());
}

export default function Home() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/entries");
    if (res.ok) {
      const data = await res.json();
      setEntries(data.entries);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setPosting(true);
    setError("");
    const res = await fetch("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    setPosting(false);
    if (res.ok) {
      setContent("");
      load();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "投稿に失敗しました");
    }
  }

  async function handleDelete(id: number) {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    await fetch(`/api/entries/${id}`, { method: "DELETE" });
  }

  const groups = groupByDay(entries);

  return (
    <main>
      <h1>分報日記</h1>
      <form className="card" onSubmit={handleSubmit}>
        <textarea
          placeholder="いまの出来事や気分を書く..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit" disabled={posting || !content.trim()}>
          {posting ? "投稿中..." : "投稿"}
        </button>
        {error && <p className="error">{error}</p>}
      </form>

      {loading && <p>読み込み中...</p>}

      {!loading && groups.length === 0 && <p>まだ記録がありません。最初の一言を書いてみましょう。</p>}

      {groups.map(([day, dayEntries]) => (
        <div className="day-group" key={day}>
          <div className="day-heading">{day}</div>
          {dayEntries.map((entry) => (
            <div className="entry" key={entry.id}>
              <span className="entry-time">{timeLabel(entry.created_at)}</span>
              <span className="entry-content">{entry.content}</span>
              <button className="delete-btn" onClick={() => handleDelete(entry.id)}>
                削除
              </button>
            </div>
          ))}
        </div>
      ))}
    </main>
  );
}
