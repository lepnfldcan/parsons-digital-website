import type { ProjectTag as Tag } from '@/lib/projects';

export default function ProjectTag({ tag, nowrap = false }: { tag: Tag; nowrap?: boolean }) {
  return (
    <span
      className={`text-[10.5px] px-2.5 py-[3px] rounded-full border ${nowrap ? 'shrink-0 whitespace-nowrap' : ''} ${
        tag.highlight
          ? 'bg-[rgba(8,145,178,0.1)] border-[rgba(8,145,178,0.2)] text-[#0891b2]'
          : 'bg-[rgba(244,243,240,0.05)] border-[rgba(244,243,240,0.08)] text-[#7a8494]'
      }`}
    >
      {tag.label}
    </span>
  );
}
