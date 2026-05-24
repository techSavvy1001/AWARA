import { SearchExperience } from "@/components/search-experience";
import { PageShell } from "@/components/site-chrome";

export default function HotelsPage() {
  return (
    <PageShell>
      <div className="bg-ink pt-24" />
      <SearchExperience mode="hotels" />
    </PageShell>
  );
}
