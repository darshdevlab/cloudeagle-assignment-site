import { redirect } from "next/navigation";
import { DELIVERABLES_HREF } from "@/lib/site-flags";

export default function LegacySolutionRedirect() {
  redirect(DELIVERABLES_HREF);
}
