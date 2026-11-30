import data from "@/data/vi.json";
import { SitePage, pageMetadata } from "@/components/site/site-page";

export const metadata = pageMetadata(data);

export default function Page() {
  return <SitePage page={data} />;
}
