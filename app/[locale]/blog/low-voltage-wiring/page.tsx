import {
  MigratedPage,
  migratedMetadata,
} from "@/components/site/migrated-page";
export function generateMetadata() {
  return migratedMetadata("/blog/low-voltage-wiring");
}
export default function Page() {
  return <MigratedPage pathname="/blog/low-voltage-wiring" />;
}
