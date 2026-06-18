import { ExperienceShell } from "@/components/experience-shell";

/* Fel-Pro Post-Purchase Experience Page.
 *
 * A single responsive page a customer reaches by scanning the QR code in the
 * product box. It offers two experiences, switchable via the pill at the top:
 *   • Traditional — the static documents/videos/links page + feedback form.
 *   • Agentic — adds an AI search above the content and a conversational
 *     assistant (bottom-right) that handles search results and feedback.
 */
export default function Page() {
  return <ExperienceShell />;
}
