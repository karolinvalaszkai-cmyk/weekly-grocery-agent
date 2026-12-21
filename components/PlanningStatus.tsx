import { Button } from "@/components/Button";
import { StateIcon } from "@/components/StateIcon";

// Shown above the card list while the agent is working. No meal is picked yet,
// so there is no card.
export function PlanningStatus() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      {/* role="status" lets screen readers announce the text when it appears */}
      <p role="status" className="flex items-center gap-2">
        <StateIcon status="working" />
        Planning your week…
      </p>
      <Button variant="secondary">Stop</Button>
    </div>
  );
}
