import { redirect } from "next/navigation";
import { DELIVERABLES_HREF } from "@/lib/site-flags";

/** Legacy path for the old fourth page. */
export default function LegacySolutionRedirect() {
  redirect(DELIVERABLES_HREF);
}
