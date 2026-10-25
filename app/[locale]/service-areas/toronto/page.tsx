import {
  LocationDetailPage,
  locationMetadata,
} from "@/components/site/location-detail-page";

export function generateMetadata() {
  return locationMetadata("toronto");
}

export default function Page() {
  return <LocationDetailPage city="toronto" />;
}
