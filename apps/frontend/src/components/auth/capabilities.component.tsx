'use client';

const CAPABILITIES = [
  {
    badge: 'Publishing',
    title: 'Unified Multi-Channel Scheduling',
    description:
      'Compose, preview, and schedule posts across Facebook Pages, Instagram, LinkedIn, X, and YouTube from a single calendar.',
  },
  {
    badge: 'Workflows',
    title: 'Team Collaboration & Approvals',
    description:
      'Draft campaigns together, review content before it goes live, and keep brand publishing schedules organized by workspace.',
  },
  {
    badge: 'Security',
    title: 'Official OAuth 2.0 & API Permissions',
    description:
      'Connects strictly through official platform APIs with scoped permissions. Disconnect or revoke any channel at any time.',
  },
  {
    badge: 'Assets',
    title: 'Centralized Media & Post Previews',
    description:
      'Manage approved images and videos in one library with per-network formatting checks before publishing.',
  },
];

export const CapabilitiesComponent = () => {
  return (
    <div className="w-full max-w-[780px] my-[36px] px-[32px] flex flex-col gap-[20px]">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-[16px]">
        {CAPABILITIES.map((item) => (
          <div
            key={item.title}
            className="rounded-[16px] flex flex-col gap-[10px] p-[22px] bg-[#1A1919] border border-[#2b2a2a]"
          >
            <div className="text-[11px] font-[600] uppercase tracking-wider text-[#FF7A00]">
              {item.badge}
            </div>
            <div className="text-[16px] font-[700] text-white">
              {item.title}
            </div>
            <div className="text-[13px] leading-[1.55] font-[400] text-[#D1D1D1]">
              {item.description}
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-[12px] px-[20px] py-[14px] bg-[#141414] border border-[#262525] text-[12px] text-[#B8B8B8] flex flex-wrap items-center justify-between gap-[8px]">
        <span>AppMarkit Posting · Official Social Publishing Platform</span>
        <span className="text-[#8E8E8E]">
          OAuth 2.0 Verified Connections · User-Controlled Permissions
        </span>
      </div>
    </div>
  );
};
