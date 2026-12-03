import { createFileRoute } from "@tanstack/react-router";
import { useSiteOrigin } from "./__root";
import { FormatPageView } from "@/components/landing/FormatPageView";
import { FORMAT_PAGES } from "@/lib/events-content";

export const Route = createFileRoute("/korporativy")({
  component: CorporateFormatPage,
});

function CorporateFormatPage() {
  const siteOrigin = useSiteOrigin();
  return <FormatPageView data={FORMAT_PAGES["/korporativy"]} siteOrigin={siteOrigin} />;
}
