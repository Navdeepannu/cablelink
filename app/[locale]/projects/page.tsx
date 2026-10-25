import {
  MigratedPage,
  migratedMetadata,
} from "@/components/site/migrated-page";
export function generateMetadata() {
  return migratedMetadata("/projects");
}
export default function Page() {
  return <MigratedPage pathname="/projects" />;
}
