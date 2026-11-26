import { ActiveTab } from '../types/quiz';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  isSubmitted: boolean;
  onPrimaryAction: () => void;
}

export function Header({
  activeTab,
  onSelectTab,
  isSubmitted,
  onPrimaryAction,
}: HeaderProps) {
  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'test', label: 'Bài luyện 40 câu' },
    { id: 'grammar', label: 'Ngữ pháp trọng tâm' },
    { id: 'results', label: 'Kết quả & Đáp án' },
  ];

  const primaryLabel =
    activeTab === 'grammar'
      ? 'Làm bài ngay'
      : isSubmitted
        ? 'Làm lại bài'
        : 'Nộp bài';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectTab('test')}
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Anh Ngữ Lớp 9
        </button>

        <nav className="flex items-center gap-5 overflow-x-auto sm:gap-7" aria-label="Điều hướng chính">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-blue-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-blue-700"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="whitespace-nowrap shrink-0 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {primaryLabel}
          </button>
        </div>
      </div>
    </header>
  );
}
