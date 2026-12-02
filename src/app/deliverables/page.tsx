import { redirect } from "next/navigation";
import { PRD_HREF } from "@/lib/site-flags";

/** Kept as a hidden route. Deliverables is not in the assignment flow yet. */
export default function DeliverablesRedirect() {
  redirect(PRD_HREF);
}
