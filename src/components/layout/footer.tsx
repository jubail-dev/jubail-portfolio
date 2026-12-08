
import Link from "next/link";
import { cacheLife } from "next/cache";

import { safeProfile, safeSettings } from "@/lib/public-data";

async function getCopyrightYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const [profile, settings, year] = await Promise.all([
    safeProfile(),
    safeSettings(),
    getCopyrightYear(),
  ]);

  const fullName = profile?.fullName || settings?.websiteTitle || "Jubail";

  return (
    <footer className="border-t border-[#34483B] bg-[#0D1411]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2.5 px-5 py-3.5 sm:flex-row sm:px-8 lg:px-10">
        {/* Brand */}
        <Link
          href="/#home"
          data-cursor-label="Home"
          className="group inline-flex items-baseline text-lg font-extrabold tracking-[-0.045em] text-[#F5F8F4] transition-colors duration-300 hover:text-white"
        >
          {fullName}
          <span className="ml-0.5 text-[#43C68B] transition-colors duration-300 group-hover:text-[#8FE6BC]">
            .
          </span>
        </Link>

        {/* Copyright */}
        <p className="text-center text-[12px] font-medium leading-relaxed tracking-[0.01em] text-[#B8C4BA] sm:text-right sm:text-[13px]">
          © {year}{" "}
          <span className="font-semibold text-[#F5F8F4]">
            {fullName}
          </span>
          <span className="text-[#B8C4BA]">. All rights reserved.</span>
        </p>
      </div>
    </footer>
  );
}
