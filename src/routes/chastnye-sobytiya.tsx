import { createFileRoute } from "@tanstack/react-router";
import { useSiteOrigin } from "./__root";
import { FormatPageView } from "@/components/landing/FormatPageView";
import { FORMAT_PAGES } from "@/lib/events-content";

export const Route = createFileRoute("/chastnye-sobytiya")({
  component: PrivateEventsFormatPage,
});

function PrivateEventsFormatPage() {
  const siteOrigin = useSiteOrigin();
  return <FormatPageView data={FORMAT_PAGES["/chastnye-sobytiya"]} siteOrigin={siteOrigin} />;
}
