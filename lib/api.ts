const BASE_URL = "https://assignment-todolist-api.vercel.app/api";
const TENANT_ID = "minjeong"; // 나만의 식별자

/** 목록에서 쓰는 할 일 */
export interface TodoItem {
  id: number;
  name: string;
  isCompleted: boolean;
}

/** 상세 페이지에서 쓰는 할 일 (메모, 이미지 포함) */
export interface TodoDetail extends TodoItem {
  memo: string | null;
  imageUrl: string | null;
}

/** 할 일 목록 조회 */
export async function getTodos(): Promise<TodoItem[]> {
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/items`, { cache: "no-store" });
  if (!res.ok) throw new Error("할 일 목록을 불러오지 못했어요.");
  return res.json();
}

/** 할 일 추가 */
export async function createTodo(name: string): Promise<TodoItem> {
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!res.ok) throw new Error("할 일을 추가하지 못했어요.");
  return res.json();
}

/** 할 일 상세 조회 */
export async function getTodo(id: number): Promise<TodoDetail> {
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/items/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("할 일을 불러오지 못했어요.");
  return res.json();
}

/** 할 일 수정 (바꿀 항목만 보내면 돼요) */
export async function updateTodo(
  id: number,
  data: Partial<Pick<TodoDetail, "name" | "memo" | "imageUrl" | "isCompleted">>
): Promise<TodoDetail> {
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/items/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("할 일을 수정하지 못했어요.");
  return res.json();
}

/** 할 일 삭제 */
export async function deleteTodo(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/items/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("할 일을 삭제하지 못했어요.");
}

/** 이미지 업로드 → 업로드된 이미지 주소를 돌려줘요 */
export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/images/upload`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("이미지를 업로드하지 못했어요.");
  const data = await res.json();
  return data.url;
}