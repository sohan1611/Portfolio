import { Achievements } from "@/components/sections/Achievements";
import { navigation } from "@/data/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

const [, , credentials] = navigation;
export const metadata = pageMetadata(credentials);

export default function CredentialsPage() {
  return <Achievements title={credentials.name} />;
}
