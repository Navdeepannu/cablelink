import {
  MigratedPage,
  migratedMetadata,
} from "@/components/site/migrated-page";
export function generateMetadata() {
  return migratedMetadata("/blog/fiber-optic-cabling");
}
export default function Page() {
  return <MigratedPage pathname="/blog/fiber-optic-cabling" />;
}
