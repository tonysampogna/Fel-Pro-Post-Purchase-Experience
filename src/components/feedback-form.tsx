import { FEEDBACK_TYPES } from "@/lib/product";
import { FieldLabel, Input } from "./sections";

/* Traditional experience: a static feedback form. */
export function FeedbackForm() {
  return (
    <section className="mt-8 lg:mt-9 lg:border-t lg:border-line lg:pt-8">
      <form className="-mx-5 border-t border-line bg-paper-2 px-5 py-6 lg:mx-0 lg:rounded-xl lg:border lg:border-line-2 lg:px-[22px] lg:py-[22px]">
        <h2 className="text-[15px] font-bold text-ink-strong lg:text-[17px]">
          Questions or feedback?
        </h2>
        <p className="mb-3.5 mt-1 text-xs text-muted-2 lg:mb-4">
          Tell the Fel-Pro team — we read every message.
        </p>

        <FieldLabel>Feedback Type</FieldLabel>
        <select
          defaultValue="Question"
          className="mb-3 h-[38px] w-full rounded-lg border border-input-line bg-paper px-3 text-[13px] text-ink-soft outline-none focus:border-felpro-red lg:h-10"
        >
          {FEEDBACK_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>

        <div className="mb-3 flex gap-2.5">
          <div className="flex-1">
            <FieldLabel>First Name</FieldLabel>
            <Input autoComplete="given-name" />
          </div>
          <div className="flex-1">
            <FieldLabel>Last Name</FieldLabel>
            <Input autoComplete="family-name" />
          </div>
        </div>

        <FieldLabel>Email</FieldLabel>
        <Input type="email" autoComplete="email" className="mb-3" />

        <FieldLabel>Subject</FieldLabel>
        <Input className="mb-3" />

        <FieldLabel>Comments</FieldLabel>
        <textarea
          rows={3}
          className="mb-3 min-h-[70px] w-full resize-y rounded-lg border border-input-line bg-paper px-3 py-2 text-[13px] text-ink-soft outline-none focus:border-felpro-red lg:min-h-[84px]"
        />

        <label className="mb-4 flex items-start gap-2 lg:mb-[18px]">
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 rounded-[3px] border border-[#c4c0b8] accent-felpro-red"
          />
          <span className="text-[11px] leading-snug text-muted-2">
            I agree to the DRiV privacy policy.
          </span>
        </label>

        <button
          type="submit"
          className="h-11 w-full rounded-lg bg-felpro-red text-sm font-bold text-white transition-colors hover:bg-felpro-red/90 lg:h-[46px]"
        >
          Submit Feedback
        </button>
      </form>
    </section>
  );
}
