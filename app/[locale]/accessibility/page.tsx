import {
  MigratedPage,
  migratedMetadata,
} from "@/components/site/migrated-page";
export function generateMetadata() {
  return migratedMetadata("/accessibility");
}
export default function Page() {
  return <MigratedPage pathname="/accessibility" />;
}
