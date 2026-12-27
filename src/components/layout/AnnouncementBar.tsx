"use client";

import React from "react";
import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-teal-800 text-teal-50 text-xs py-2 text-center px-4">
      <Link href="/shipping-policy" className="hover:underline">
        Free same-day delivery across Raipur on orders above ₹500
      </Link>
    </div>
  );
}
