import { useRef } from 'react';
import { STORIES, type StoryIconKey } from '../data/stories';
import { useStore } from '../context/StoreContext';

function StoryGarmentIcon({ kind }: { kind: StoryIconKey }) {
  const common = {
    viewBox: '0 0 28 28',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.65,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'w-7 h-7 sm:w-8 sm:h-8 shrink-0',
    'aria-hidden': true as const,
  };

  switch (kind) {
    case 'blazer':
      return (
        <svg {...common}>
          <path d="M9 4.5L5.5 7.5L3.5 19L7.5 20L9 11V23.5H19V11L20.5 20L24.5 19L22.5 7.5L19 4.5L14 13L9 4.5Z" />
          <path d="M14 13V23.5" />
        </svg>
      );
    case 'shirt':
      return (
        <svg {...common}>
          <path d="M9.5 4.5L5 7.5L3 14.5L7 16L8.5 11.5V23.5H19.5V11.5L21 16L25 14.5L23 7.5L18.5 4.5L14 7.5L9.5 4.5Z" />
          <path d="M14 7.5V23.5" />
          <path d="M10.5 4.5L14 9L17.5 4.5" />
        </svg>
      );
    case 'suit':
      return (
        <svg {...common}>
          <path d="M8.5 4.5L5 7.5L3.5 18.5L7 19.5L8.5 11V23.5H19.5V11L21 19.5L24.5 18.5L23 7.5L19.5 4.5L14 14L8.5 4.5Z" />
          <path d="M14 6V12" />
          <path d="M12.5 9L14 14L15.5 9" />
        </svg>
      );
    case 'jacket':
      return (
        <svg {...common}>
          <path d="M9.5 5H18.5L23 8.5L24.5 19.5L20.5 20.5L19 12V23H9V12L7.5 20.5L3.5 19.5L5 8.5L9.5 5Z" />
          <path d="M14 5V23" />
          <path d="M10.5 16.5H12M16 16.5H17.5" />
        </svg>
      );
    case 'shoe':
      return (
        <svg {...common}>
          <path d="M4 17.5C4 15.5 5.5 13 8 11.5L10.5 9.5C12.5 11.5 15.5 12.5 19 13C22 13.5 24 15 24 17.5V19.5H4V17.5Z" />
          <path d="M4 19.5H24" />
          <path d="M9.5 13.5L14 14.5" />
        </svg>
      );
    case 'pants':
      return (
        <svg {...common}>
          <path d="M8 4.5H20L21.5 23.5H16.2L14 11.5L11.8 23.5H6.5L8 4.5Z" />
          <path d="M8 8H20" />
        </svg>
      );
    case 'hoodie':
      return (
        <svg {...common}>
          <path d="M10 6.5C10 4.5 11.8 3.5 14 3.5C16.2 3.5 18 4.5 18 6.5L22.5 9L24.5 19.5L20.5 20.5L19 12.5V23.5H9V12.5L7.5 20.5L3.5 19.5L5.5 9L10 6.5Z" />
          <path d="M12.5 8.5V13M15.5 8.5V13" />
          <path d="M10.5 18.5H17.5L18.5 22H9.5L10.5 18.5Z" />
        </svg>
      );
    case 'belt':
      return (
        <svg {...common}>
          <rect x="3.5" y="10" width="7" height="8" rx="1.5" />
          <path d="M10.5 11.5H23C24 11.5 24.5 12.2 24.5 14C24.5 15.8 24 16.5 23 16.5H10.5" />
          <path d="M7 14H10.5" />
          <circle cx="19" cy="14" r="0.8" fill="currentColor" />
          <circle cx="21.5" cy="14" r="0.8" fill="currentColor" />
        </svg>
      );
  }
}

export function StoryBar() {
  const { setActiveStoryId } = useStore();
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleOpenStory = (storyId: string) => {
    setActiveStoryId(storyId);
  };

  return (
    <section aria-label="استوری‌های منتخب مَن استایل" className="py-4 sm:py-5">
      <div className="max-w-[1380px] mx-auto">
        <div className="overflow-x-auto no-scrollbar">
          {/* w-max + mx-auto centers the group on desktop when it fits, while staying horizontally scrollable on mobile */}
          <div className="flex items-start gap-4 sm:gap-6 w-max mx-auto px-4 sm:px-6 pt-1 pb-2">
            {STORIES.map((story) => (
              <button
                key={story.id}
                ref={(el) => {
                  triggerRefs.current[story.id] = el;
                }}
                type="button"
                data-story-trigger={story.id}
                onClick={() => handleOpenStory(story.id)}
                className="group flex flex-col items-center w-[76px] sm:w-[86px] shrink-0 focus:outline-none cursor-pointer"
              >
                <div
                  dir="ltr"
                  className="relative flex items-center justify-center w-[72px] h-[72px] sm:w-[82px] sm:h-[82px] rounded-full p-[3px] ring-2 ring-[var(--brand-primary)] ring-offset-2 ring-offset-[var(--brand-background)] bg-[var(--brand-surface)] shadow-[0_6px_18px_rgba(2,110,156,0.14)] transition-transform duration-200 group-hover:scale-[1.03] group-focus-visible:ring-offset-4"
                >
                  <div className="w-full h-full rounded-full bg-[var(--brand-surface-alt)] text-[var(--brand-primary)] border border-[var(--brand-border)] flex items-center justify-center">
                    <StoryGarmentIcon kind={story.icon} />
                  </div>

                  {story.badge && (
                    <span
                      dir="rtl"
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-[var(--brand-primary)] text-white text-[10px] font-bold leading-none shadow-sm whitespace-nowrap"
                    >
                      {story.badge}
                    </span>
                  )}
                </div>

                <span className="mt-3 text-[11px] sm:text-xs font-medium text-[var(--brand-text)] text-center leading-tight line-clamp-1 w-full">
                  {story.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
