import {
  MigratedPage,
  migratedMetadata,
} from "@/components/site/migrated-page";
export function generateMetadata() {
  return migratedMetadata("/terms");
}
export default function Page() {
  return <MigratedPage pathname="/terms" />;
}
