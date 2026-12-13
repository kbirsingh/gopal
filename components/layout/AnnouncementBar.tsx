import { ANNOUNCEMENT_CONFIG } from "@/data/homepage";

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-on-primary py-2 px-gutter-md">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-gutter-md text-center">
        <p className="font-label text-label-md text-on-primary">
          {ANNOUNCEMENT_CONFIG.text}
        </p>
        <span className="hidden sm:inline-flex items-center rounded-full bg-primary-container text-on-primary-container px-2.5 py-0.5 font-mono text-mono-sm">
          {ANNOUNCEMENT_CONFIG.couponCode}
        </span>
      </div>
    </div>
  );
}
