"use client";

import React from "react";
import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#F6EFE4] text-[#634B2D] border-b border-[#EDD9BE] text-xs font-medium py-2 text-center px-4">
      <Link href="/shipping-policy" className="hover:underline">
        Free same-day delivery across Raipur on orders above ₹500
      </Link>
    </div>
  );
}
