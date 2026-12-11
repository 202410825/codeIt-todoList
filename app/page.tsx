"use client";

import { useEffect, useState } from "react";
import { getTodos, createTodo, updateTodo, TodoItem } from "@/lib/api";
import CheckListItem from "@/components/CheckListItem";
import EmptyState from "@/components/EmptyState";

/**
 * 할 일 목록 페이지 (/)
 * - 할 일 추가 (버튼 클릭 or 엔터)
 * - 진행 중(TO DO) / 완료(DONE) 나눠서 보여주기
 * - 체크박스로 완료 상태 전환
 */
export default function Home() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [input, setInput] = useState("");

  // 페이지가 처음 열릴 때 서버에서 목록 불러오기
  useEffect(() => {
    getTodos().then(setTodos);
  }, []);

  // 할 일 추가
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newTodo = await createTodo(input.trim());
    setTodos((prev) => [...prev, newTodo]);
    setInput("");
  };

  // 완료 상태 바꾸기 (진행 중 ↔ 완료)
  const handleToggle = async (todo: TodoItem) => {
    const updated = await updateTodo(todo.id, { isCompleted: !todo.isCompleted });
    setTodos((prev) =>
      prev.map((t) => (t.id === todo.id ? { ...t, isCompleted: updated.isCompleted } : t))
    );
  };

  const todoList = todos.filter((todo) => !todo.isCompleted);
  const doneList = todos.filter((todo) => todo.isCompleted);
  const hasInput = input.trim() !== "";

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-6 md:px-6">
      {/* 입력창 + 추가 버튼 */}
      <form onSubmit={handleSubmit} className="flex gap-2 md:gap-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="할 일을 입력해주세요"
          className="h-[56px] min-w-0 flex-1 rounded-full border-2 border-slate-900 bg-slate-100 px-6 shadow-[4px_4px_0_0_#0f172a] outline-none placeholder:text-slate-500"
        />
        <button
          type="submit"
          className={`flex h-[56px] w-[56px] shrink-0 items-center justify-center gap-1 rounded-full border-2 border-slate-900 font-bold shadow-[4px_4px_0_0_#0f172a] md:w-[168px] ${
            hasInput ? "bg-violet-600 text-white" : "bg-slate-200 text-slate-900"
          }`}
        >
          <span className="text-xl">+</span>
          <span className="hidden md:inline">추가하기</span>
        </button>
      </form>

      {/* TO DO / DONE (데스크탑: 좌우 2단, 그 외: 위아래) */}
      <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-6">
        <section>
          <img src="/images/todo.svg" alt="TO DO" className="mb-4 h-9" />
          {todoList.length === 0 ? (
            <EmptyState type="todo" />
          ) : (
            <ul className="space-y-4">
              {todoList.map((todo) => (
                <CheckListItem key={todo.id} todo={todo} onToggle={handleToggle} />
              ))}
            </ul>
          )}
        </section>

        <section>
          <img src="/images/done.svg" alt="DONE" className="mb-4 h-9" />
          {doneList.length === 0 ? (
            <EmptyState type="done" />
          ) : (
            <ul className="space-y-4">
              {doneList.map((todo) => (
                <CheckListItem key={todo.id} todo={todo} onToggle={handleToggle} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}