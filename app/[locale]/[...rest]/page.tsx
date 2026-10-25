import { notFound } from "next/navigation";

// This route intentionally throws a 404 instead of rendering a successful page.
// Exclude it from instant-navigation validation, just like Next's built-in 404 route.
export const instant = false;

export default function UnmatchedPage() {
  notFound();
}
