interface EmptyStateProps {
  type: "todo" | "done";
}

const CONTENT = {
  todo: {
    image: "empty-todo",
    message: ["할 일이 없어요.", "TODO를 새롭게 추가해주세요!"],
  },
  done: {
    image: "empty-done",
    message: ["아직 다 한 일이 없어요.", "해야 할 일을 체크해보세요!"],
  },
};

/**
 * 목록이 비어 있을 때 보여주는 화면
 * - 모바일: 작은 그림 / 태블릿·데스크탑: 큰 그림
 */
export default function EmptyState({ type }: EmptyStateProps) {
  const { image, message } = CONTENT[type];

  return (
    <div className="flex flex-col items-center py-6 text-center">
      <img src={`/images/${image}-small.svg`} alt="" className="w-[120px] md:hidden" />
      <img src={`/images/${image}-large.svg`} alt="" className="hidden w-[240px] md:block" />
      <p className="mt-6 font-bold leading-relaxed text-slate-400">
        {message[0]}
        <br />
        {message[1]}
      </p>
    </div>
  );
}