import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AppMarkit Posting — Schedule, Collaborate & Publish Everywhere',
  description:
    'AppMarkit Posting is an open-source social media scheduling, AI content drafting, analytics, and multi-channel publishing workspace.',
  alternates: { canonical: 'https://post.appmarkit.com' },
};

const PLATFORMS = [
  { name: 'YouTube', icon: '/icons/platforms/youtube.svg', detail: 'Videos, Shorts & Analytics' },
  { name: 'Facebook Pages', icon: '/icons/platforms/facebook.png', detail: 'Posts, Photos, Reels & Insights' },
  { name: 'Instagram', icon: '/icons/platforms/instagram.png', detail: 'Feed, Carousels & Reels' },
  { name: 'Threads', icon: '/icons/platforms/threads.png', detail: 'Threads & Replies' },
  { name: 'LinkedIn', icon: '/icons/platforms/linkedin.png', detail: 'Personal Profiles' },
  { name: 'LinkedIn Pages', icon: '/icons/platforms/linkedin-page.png', detail: 'Company & Brand Pages' },
  { name: 'X (Twitter)', icon: '/icons/platforms/x.png', detail: 'Posts, Threads & Media' },
  { name: 'TikTok', icon: '/icons/platforms/tiktok.png', detail: 'Video & Photo Publishing' },
  { name: 'Pinterest', icon: '/icons/platforms/pinterest.png', detail: 'Boards & Rich Pins' },
  { name: 'Reddit', icon: '/icons/platforms/reddit.png', detail: 'Subreddit Submissions' },
  { name: 'Bluesky', icon: '/icons/platforms/bluesky.png', detail: 'AT Protocol Posts' },
  { name: 'Mastodon', icon: '/icons/platforms/mastodon.png', detail: 'Federated Publishing' },
  { name: 'Discord', icon: '/icons/platforms/discord.png', detail: 'Community Webhooks' },
  { name: 'Slack', icon: '/icons/platforms/slack.png', detail: 'Channel Announcements' },
  { name: 'Telegram', icon: '/icons/platforms/telegram.png', detail: 'Channels & Groups' },
  { name: 'WordPress & Blogs', icon: '/icons/platforms/wordpress.png', detail: 'Long-Form Distribution' },
];

const FEATURES = [
  {
    tag: 'Scheduling',
    title: 'Unified Visual Calendar',
    description:
      'Plan weekly and monthly campaigns across every brand and network from a single drag-and-drop calendar backed by reliable Temporal workflows.',
  },
  {
    tag: 'Customization',
    title: 'Per-Network Previews & Formats',
    description:
      'Write once, then tailor hashtags, video titles, thumbnails, privacy visibility, and thread structure per channel with accurate live previews.',
  },
  {
    tag: 'AI & Media',
    title: 'AI Copilot & Design Library',
    description:
      'Draft variations with AI, organize approved campaign videos and images in one central media library, and fine-tune visuals before publishing.',
  },
  {
    tag: 'Collaboration',
    title: 'Team Workspaces & Client Approvals',
    description:
      'Invite team members into multi-workspace organizations and share public post preview links (/p) with clients to collect inline feedback.',
  },
  {
    tag: 'Insights',
    title: 'Channel & Post Analytics',
    description:
      'Track follower trends, views, impressions, and engagement directly inside your analytics view for every connected social account.',
  },
  {
    tag: 'Automation',
    title: 'Public API, CLI & MCP Server',
    description:
      'Connect AI agents (Claude, Cursor, Codex), webhooks, or automation workflows to create drafts and schedule launches programmatically.',
  },
];

const FAQS = [
  {
    q: 'How does AppMarkit Posting connect to my social channels?',
    a: 'Every channel connects strictly through that network’s official OAuth 2.0 flow with explicit permission scopes. We never ask for your social account password, and you can disconnect any channel anytime in one click.',
  },
  {
    q: 'Can I preview and approve posts with clients before publishing?',
    a: 'Yes. Every draft and scheduled post supports shareable preview links where reviewers can inspect final formatting, videos, captions, and leave time-stamped feedback.',
  },
  {
    q: 'Is AppMarkit Posting open source?',
    a: 'Yes. The application source code is published under the GNU AGPL-3.0 license at github.com/sagaargroups/appmarkit-posting and operated on sovereign infrastructure by AppMarkit.',
  },
  {
    q: 'How do I revoke access or delete my workspace data?',
    a: 'You can remove individual channels from the Channels drawer or delete your entire account under Settings > Account > Delete Account. Full instructions and third-party revocation links are available on our Data Deletion page.',
  },
];

export default function HomePage() {
  return (
    <main className="text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,122,0,0.16),transparent_60%)]" />
        <div className="max-w-6xl mx-auto px-5 py-16 lg:py-24 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF7A00]/30 bg-[#FF7A00]/10 px-3.5 py-1 text-[12px] font-semibold text-[#FF7A00]">
              <span>Open Source (GNU AGPL-3.0)</span>
              <span>·</span>
              <span>Official OAuth 2.0 Publishing</span>
            </div>

            <h1 className="text-[38px] sm:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.1] text-white">
              Schedule, Collaborate &amp;{' '}
              <span className="text-[#FF7A00]">Publish Everywhere</span>
            </h1>

            <p className="text-[16px] sm:text-[18px] text-white/70 leading-[1.65] max-w-2xl mx-auto">
              <strong>AppMarkit Posting</strong> unifies your social calendar, video uploads,
              per-network formatting, analytics, and AI-assisted workflows into one clean workspace.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/auth"
                className="rounded-[10px] bg-[#FF7A00] hover:bg-[#e56d00] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors"
              >
                Create Free Account
              </Link>
              <Link
                href="/auth/login"
                className="rounded-[10px] border border-white/15 bg-[#161616] hover:bg-[#1f1f1f] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors"
              >
                Sign In to Workspace
              </Link>
              <a
                href="https://github.com/sagaargroups/appmarkit-posting"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[10px] border border-white/10 px-5 py-3.5 text-[14px] font-medium text-white/75 hover:text-white hover:border-white/25 transition-colors"
              >
                GitHub Source
              </a>
            </div>
          </div>

          {/* Interactive-style Workspace Preview */}
          <div className="mt-14 rounded-[18px] border border-white/12 bg-[#141414] p-4 sm:p-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF7A00]" />
                </div>
                <span className="text-[13px] font-semibold text-white/85">
                  Launch Calendar · Multi-Channel Queue
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-white/60">
                <span className="rounded-md bg-[#1E1E1E] border border-white/10 px-2.5 py-1">
                  Temporal Queue Active
                </span>
                <span className="rounded-md bg-[#FF7A00]/15 border border-[#FF7A00]/30 text-[#FF7A00] px-2.5 py-1 font-medium">
                  MCP &amp; Public API Enabled
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-5">
              <div className="lg:col-span-4 rounded-[12px] bg-[#1A1919] border border-white/10 p-4 space-y-3">
                <div className="text-[11px] uppercase tracking-wider font-semibold text-white/50">
                  Connected Channels
                </div>
                <div className="space-y-2">
                  {[
                    { name: 'YouTube Channel', status: 'OAuth Verified', icon: '/icons/platforms/youtube.svg' },
                    { name: 'Instagram Professional', status: 'OAuth Verified', icon: '/icons/platforms/instagram.png' },
                    { name: 'LinkedIn Page', status: 'OAuth Verified', icon: '/icons/platforms/linkedin.png' },
                    { name: 'Facebook Page', status: 'OAuth Verified', icon: '/icons/platforms/facebook.png' },
                  ].map((ch) => (
                    <div
                      key={ch.name}
                      className="flex items-center justify-between rounded-[8px] bg-[#131313] border border-white/8 px-3 py-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <img src={ch.icon} alt={ch.name} width={20} height={20} className="w-5 h-5 rounded" />
                        <span className="text-[13px] font-medium text-white">{ch.name}</span>
                      </div>
                      <span className="text-[11px] text-[#FF7A00] font-medium">{ch.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    day: 'Mon · 09:00 AM',
                    channel: 'YouTube',
                    title: 'Product Walkthrough & Tutorial',
                    state: 'Scheduled',
                    tags: ['Public', 'Thumbnail Attached'],
                  },
                  {
                    day: 'Wed · 12:30 PM',
                    channel: 'LinkedIn + X',
                    title: 'Weekly Engineering Release Thread',
                    state: 'Approved',
                    tags: ['Client Preview Ready', 'Carousel'],
                  },
                  {
                    day: 'Fri · 05:00 PM',
                    channel: 'Instagram + FB',
                    title: 'Behind-the-Scenes Short Clip',
                    state: 'Queued',
                    tags: ['9:16 Video', 'Caption Localized'],
                  },
                ].map((slot) => (
                  <div
                    key={slot.title}
                    className="rounded-[12px] bg-[#1A1919] border border-white/10 p-4 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-white/55">
                        <span>{slot.day}</span>
                        <span className="text-[#FF7A00] font-semibold">{slot.state}</span>
                      </div>
                      <div className="text-[12px] font-semibold text-white/70">{slot.channel}</div>
                      <div className="text-[14px] font-bold text-white leading-snug">{slot.title}</div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {slot.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/65"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Platforms Grid */}
      <section id="platforms" className="max-w-6xl mx-auto px-5 py-16 space-y-8 border-b border-white/10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#FF7A00]">
            Connected Ecosystem
          </p>
          <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.02em]">
            Publish Across Social, Video &amp; Developer Networks
          </h2>
          <p className="text-[14px] text-white/65">
            Authorize channels via official OAuth 2.0 integrations with granular, user-controlled permissions.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {PLATFORMS.map((platform) => (
            <div
              key={platform.name}
              className="rounded-[12px] border border-white/10 bg-[#151515] p-4 flex items-center gap-3 hover:border-[#FF7A00]/40 transition-colors"
            >
              <img
                src={platform.icon}
                alt={platform.name}
                width={32}
                height={32}
                className="w-8 h-8 rounded-[8px] shrink-0 object-contain bg-white/5 p-1"
              />
              <div className="min-w-0">
                <div className="text-[14px] font-semibold text-white truncate">{platform.name}</div>
                <div className="text-[11px] text-white/55 truncate">{platform.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities Grid */}
      <section id="features" className="max-w-6xl mx-auto px-5 py-16 space-y-10 border-b border-white/10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#FF7A00]">
            Built for Teams &amp; Builders
          </p>
          <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.02em]">
            Everything Needed to Run Content Operations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feat) => (
            <article
              key={feat.title}
              className="rounded-[14px] border border-white/10 bg-[#151515] p-6 space-y-3"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FF7A00]">
                {feat.tag}
              </div>
              <h3 className="text-[18px] font-bold text-white">{feat.title}</h3>
              <p className="text-[14px] text-white/65 leading-[1.6]">{feat.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* OAuth Security & Transparency */}
      <section id="security" className="max-w-6xl mx-auto px-5 py-16 space-y-8 border-b border-white/10">
        <div className="rounded-[16px] border border-[#FF7A00]/25 bg-[#FF7A00]/5 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#FF7A00]">
              Security &amp; User Control
            </p>
            <h2 className="text-[24px] sm:text-[28px] font-bold">
              Scoped Permissions, Encrypted Tokens &amp; Instant Revocation
            </h2>
            <p className="text-[14px] text-white/75 leading-[1.65]">
              AppMarkit Posting requests only the permissions required to inspect channels, schedule
              your media, and fetch analytics you choose to view. We never sell user data, never
              serve third-party advertising from API data, and never train AI models on your private drafts.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <Link
              href="/privacy"
              className="rounded-[10px] border border-white/15 bg-[#141414] px-4 py-2.5 text-[13px] font-medium hover:border-white/30"
            >
              Read Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="rounded-[10px] border border-white/15 bg-[#141414] px-4 py-2.5 text-[13px] font-medium hover:border-white/30"
            >
              Read Terms of Service
            </Link>
            <Link
              href="/data-deletion"
              className="rounded-[10px] border border-[#FF7A00]/40 bg-[#FF7A00]/15 text-[#FF7A00] px-4 py-2.5 text-[13px] font-semibold hover:bg-[#FF7A00]/25"
            >
              Data Deletion &amp; Revocation
            </Link>
          </div>
        </div>

        {/* FAQ */}
        <div className="space-y-4 pt-4">
          <h2 className="text-[24px] font-bold">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="rounded-[12px] border border-white/10 bg-[#151515] p-5 space-y-2"
              >
                <h3 className="text-[15px] font-semibold text-white">{item.q}</h3>
                <p className="text-[13px] text-white/65 leading-[1.6]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-4xl mx-auto px-5 py-16 text-center space-y-5">
        <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.02em]">
          Ready to Organize Your Publishing Calendar?
        </h2>
        <p className="text-[15px] text-white/65">
          Sign in with your account or create a free workspace to connect your channels in minutes.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href="/auth"
            className="rounded-[10px] bg-[#FF7A00] hover:bg-[#e56d00] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors"
          >
            Get Started Now
          </Link>
          <Link
            href="/auth/login"
            className="rounded-[10px] border border-white/15 bg-[#161616] hover:bg-[#1f1f1f] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors"
          >
            Sign In
          </Link>
        </div>
      </section>
    </main>
  );
}
