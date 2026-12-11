"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getTodo, updateTodo, deleteTodo, uploadImage } from "@/lib/api";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

/**
 * 할 일 상세 페이지 (/items/{itemId})
 * - 이름, 상태(진행/완료), 메모, 이미지 수정
 * - 수정 완료 / 삭제 후 목록 페이지로 이동
 */
export default function ItemDetail() {
  const { itemId } = useParams<{ itemId: string }>();
  const id = Number(itemId);
  const router = useRouter();

  const [name, setName] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [memo, setMemo] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 페이지가 열리면 서버에서 이 할 일 정보 불러오기
  useEffect(() => {
    getTodo(id).then((todo) => {
      setName(todo.name);
      setIsCompleted(todo.isCompleted);
      setMemo(todo.memo ?? "");
      setImageUrl(todo.imageUrl);
      setIsLoading(false);
    });
  }, [id]);

  // 이미지 선택 → 검사 → 업로드
  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // 같은 파일을 다시 골라도 작동하도록 초기화
    if (!file) return;

    // 파일 이름은 영어(숫자, 공백, . - _ 포함)로만
    if (!/^[a-zA-Z0-9 ._-]+$/.test(file.name)) {
      alert("이미지 파일 이름은 영어로만 이루어져야 해요.");
      return;
    }
    // 파일 크기는 5MB 이하
    if (file.size > MAX_IMAGE_SIZE) {
      alert("5MB 이하의 이미지만 올릴 수 있어요.");
      return;
    }

    const url = await uploadImage(file);
    setImageUrl(url);
  };

  // 수정 완료 → 서버에 저장하고 목록으로
  const handleSave = async () => {
    await updateTodo(id, {
      name,
      isCompleted,
      memo,
      ...(imageUrl ? { imageUrl } : {}),
    });
    router.push("/");
  };

  // 삭제 → 서버에서 지우고 목록으로
  const handleDelete = async () => {
    await deleteTodo(id);
    router.push("/");
  };

  if (isLoading) return <p className="p-6">불러오는 중...</p>;

  return (
    <main className="mx-auto max-w-[1000px] p-6">
      {/* 이름 + 상태 */}
      <div
        className={`flex items-center justify-center gap-4 rounded-3xl border-2 border-slate-900 py-4 ${
          isCompleted ? "bg-violet-100" : "bg-white"
        }`}
      >
        <button type="button" onClick={() => setIsCompleted(!isCompleted)}>
          <img
            src={isCompleted ? "/images/checkbox-checked.svg" : "/images/checkbox.svg"}
            alt="상태 바꾸기"
            className="h-8 w-8"
          />
        </button>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-transparent text-xl font-bold underline outline-none"
        />
      </div>

      {/* 이미지 + 메모 (넓은 화면: 가로 / 좁은 화면: 세로) */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[384px_1fr]">
        {/* 이미지: 칸을 누르면 파일 선택 창이 열려요 */}
        <label
          className={`relative flex h-[311px] cursor-pointer items-center justify-center overflow-hidden rounded-3xl bg-slate-50 ${
            imageUrl ? "" : "border-2 border-dashed border-slate-300"
          }`}
        >
          {imageUrl ? (
            <img src={imageUrl} alt="첨부 이미지" className="h-full w-full object-cover" />
          ) : (
            <img src="/images/img.svg" alt="" className="h-16 w-16" />
          )}
          <span
            className={`absolute bottom-4 right-4 flex h-16 w-16 items-center justify-center rounded-full ${
              imageUrl ? "border-2 border-slate-900 bg-slate-900/50" : "bg-slate-200"
            }`}
          >
            <img src={imageUrl ? "/images/edit.svg" : "/images/plus-gray.svg"} alt="" className="h-6 w-6" />
          </span>
          <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
        </label>

        {/* 메모 */}
        <div className="h-[311px] rounded-3xl bg-[url('/images/memo.svg')] bg-cover p-6">
          <p className="text-center font-bold text-amber-800">Memo</p>
          <textarea
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="메모를 입력해주세요"
            className="mt-4 h-[220px] w-full resize-none bg-transparent text-center outline-none"
          />
        </div>
      </div>

      {/* 버튼 (넓은 화면: 오른쪽 / 좁은 화면: 가운데) */}
      <div className="mt-6 flex justify-center gap-4 lg:justify-end">
        <button
          onClick={handleSave}
          className={`rounded-full border-2 border-slate-900 px-6 py-3 font-bold shadow-[4px_4px_0_0_#0f172a] ${
            isCompleted ? "bg-lime-300" : "bg-slate-200"
          }`}
        >
          ✓ 수정 완료
        </button>
        <button
          onClick={handleDelete}
          className="rounded-full border-2 border-slate-900 bg-rose-500 px-6 py-3 font-bold text-white shadow-[4px_4px_0_0_#0f172a]"
        >
          ✕ 삭제하기
        </button>
      </div>
    </main>
  );
}