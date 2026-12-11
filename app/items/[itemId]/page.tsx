import { Suspense } from "react";
import ItemDetail from "./ItemDetail";

/**
 * 할 일 상세 페이지 (/items/{itemId})
 * 주소의 번호를 읽는 동안 "불러오는 중..."을 보여줘요.
 */
export default function ItemDetailPage() {
  return (
    <Suspense fallback={<p className="p-6">불러오는 중...</p>}>
      <ItemDetail />
    </Suspense>
  );
}