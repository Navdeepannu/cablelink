import {
  MigratedPage,
  migratedMetadata,
} from "@/components/site/migrated-page";
export function generateMetadata() {
  return migratedMetadata("/blog/structured-cabling");
}
export default function Page() {
  return <MigratedPage pathname="/blog/structured-cabling" />;
}
