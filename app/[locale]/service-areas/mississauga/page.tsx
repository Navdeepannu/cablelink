import {
  LocationDetailPage,
  locationMetadata,
} from "@/components/site/location-detail-page";

export function generateMetadata() {
  return locationMetadata("mississauga");
}

export default function Page() {
  return <LocationDetailPage city="mississauga" />;
}
