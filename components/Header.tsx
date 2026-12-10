/**
 * 모든 페이지 상단에 표시되는 헤더(GNB)
 * - 모바일: 캐릭터 로고만 표시
 * - 태블릿/데스크탑: "do it ;" 글자 로고 표시
 * - 로고 클릭 시 '/'로 이동 (새로고침)
 */
export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-15 max-w-[1200px] items-center px-4 md:px-6">
        <a href="/">
          <img src="/images/logo-small.svg" alt="do it 로고" className="h-10 md:hidden" />
          <img src="/images/logo-large.svg" alt="do it 로고" className="hidden h-10 md:block" />
        </a>
      </div>
    </header>
  );
}