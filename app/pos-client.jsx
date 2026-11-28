"use client";

import dynamic from "next/dynamic";

const POSApp = dynamic(() => import("../src/App.jsx"), { ssr: false });

export default function POSClient() {
  return <POSApp />;
}
