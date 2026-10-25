import {
  MigratedPage,
  migratedMetadata,
} from "@/components/site/migrated-page";
export function generateMetadata() {
  return migratedMetadata("/privacy");
}
export default function Page() {
  return <MigratedPage pathname="/privacy" />;
}
