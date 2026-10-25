import {
  LocationDetailPage,
  locationMetadata,
} from "@/components/site/location-detail-page";

export function generateMetadata() {
  return locationMetadata("montreal");
}

export default function Page() {
  return <LocationDetailPage city="montreal" />;
}
