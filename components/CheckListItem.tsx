import Link from "next/link";
import { TodoItem } from "@/lib/api";

interface CheckListItemProps {
  todo: TodoItem;
  onToggle: (todo: TodoItem) => void;
}

/**
 * 할 일 한 줄 (피그마 check-list)
 * - 왼쪽 체크박스: 클릭하면 진행 중 ↔ 완료 전환
 * - 이름: 클릭하면 상세 페이지로 이동
 */
export default function CheckListItem({ todo, onToggle }: CheckListItemProps) {
  return (
    <li
      className={`flex items-center gap-4 rounded-full border-2 border-slate-900 px-3 py-2 ${
        todo.isCompleted ? "bg-violet-100" : "bg-white"
      }`}
    >
      <button type="button" onClick={() => onToggle(todo)}>
        <img
          src={todo.isCompleted ? "/images/checkbox-checked.svg" : "/images/checkbox.svg"}
          alt={todo.isCompleted ? "완료 취소" : "완료하기"}
          className="h-8 w-8"
        />
      </button>
      <Link
        href={`/items/${todo.id}`}
        className={`flex-1 ${todo.isCompleted ? "line-through" : ""}`}
      >
        {todo.name}
      </Link>
    </li>
  );
}