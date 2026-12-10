"use client";

import { useEffect, useState } from "react";
import { getTodos, createTodo, updateTodo, TodoItem } from "@/lib/api";
import CheckListItem from "@/components/CheckListItem";

export default function Home() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [input, setInput] = useState("");

  // 페이지가 처음 열릴 때 서버에서 목록 불러오기
  useEffect(() => {
    getTodos().then(setTodos);
  }, []);

  // 할 일 추가 (버튼 클릭 or 엔터)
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

  return (
    <main className="mx-auto max-w-[1200px] p-6">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="할 일을 입력해주세요"
          className="flex-1 rounded-full border-2 border-slate-900 bg-slate-100 px-6 py-3"
        />
        <button type="submit" className="rounded-full border-2 border-slate-900 bg-slate-200 px-6 font-bold">
          + 추가하기
        </button>
      </form>

      <h2 className="mt-8 mb-4 font-bold">TO DO</h2>
      <ul className="space-y-4">
        {todoList.map((todo) => (
          <CheckListItem key={todo.id} todo={todo} onToggle={handleToggle} />
        ))}
      </ul>

      <h2 className="mt-8 mb-4 font-bold">DONE</h2>
      <ul className="space-y-4">
        {doneList.map((todo) => (
          <CheckListItem key={todo.id} todo={todo} onToggle={handleToggle} />
        ))}
      </ul>
    </main>
  );
}