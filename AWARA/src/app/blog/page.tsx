import { PageShell } from "@/components/site-chrome";
import { WeatherBlog } from "@/components/weather-blog";

export default function BlogPage() {
  return (
    <PageShell>
      <div className="bg-ink pt-24" />
      <WeatherBlog />
    </PageShell>
  );
}
