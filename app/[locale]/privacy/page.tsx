import { PolicyPage, policyMetadata } from "@/components/site/policy-page";
export function generateMetadata() {
  return policyMetadata("privacy");
}
export default function Page() {
  return <PolicyPage kind="privacy" />;
}
