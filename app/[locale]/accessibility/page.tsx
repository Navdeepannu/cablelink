import { PolicyPage, policyMetadata } from "@/components/site/policy-page";
export function generateMetadata() {
  return policyMetadata("accessibility");
}
export default function Page() {
  return <PolicyPage kind="accessibility" />;
}
