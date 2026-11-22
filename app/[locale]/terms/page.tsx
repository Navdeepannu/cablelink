import { PolicyPage, policyMetadata } from "@/components/site/policy-page";
export function generateMetadata() {
  return policyMetadata("terms");
}
export default function Page() {
  return <PolicyPage kind="terms" />;
}
