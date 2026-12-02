import { redirect } from "next/navigation";
import { PRD_HREF } from "@/lib/site-flags";

/** Legacy path for the old fourth page. */
export default function LegacySolutionRedirect() {
  redirect(PRD_HREF);
}
