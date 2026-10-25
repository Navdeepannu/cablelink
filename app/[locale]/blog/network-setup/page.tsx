import {
  MigratedPage,
  migratedMetadata,
} from "@/components/site/migrated-page";
export function generateMetadata() {
  return migratedMetadata("/blog/network-setup");
}
export default function Page() {
  return <MigratedPage pathname="/blog/network-setup" />;
}
