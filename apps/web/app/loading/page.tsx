import { EnhancedLoadingScreen } from "@/components/Loading/EnhancedLoadingScreen";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Page() {
  return <EnhancedLoadingScreen />;
}
