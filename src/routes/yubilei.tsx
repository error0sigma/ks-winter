import { createFileRoute } from "@tanstack/react-router";
import { useSiteOrigin } from "./__root";
import { FormatPageView } from "@/components/landing/FormatPageView";
import { FORMAT_PAGES } from "@/lib/events-content";

export const Route = createFileRoute("/yubilei")({
  component: AnniversaryFormatPage,
});

function AnniversaryFormatPage() {
  const siteOrigin = useSiteOrigin();
  return <FormatPageView data={FORMAT_PAGES["/yubilei"]} siteOrigin={siteOrigin} />;
}
