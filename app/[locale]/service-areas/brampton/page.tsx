import {
  MigratedPage,
  migratedMetadata,
} from "@/components/site/migrated-page";
export function generateMetadata() {
  return migratedMetadata("/service-areas/brampton");
}
export default function Page() {
  return <MigratedPage pathname="/service-areas/brampton" />;
}
