import { AlertTriangle, RotateCcw } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { callHref, whatsappHref } from "@/data/site";

export function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-[#dbe4df] bg-white">
      <div className="h-56 animate-pulse bg-[#e9efec]" />
      <div className="space-y-4 p-5">
        <div className="h-5 w-3/4 animate-pulse rounded bg-[#e9efec]" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-[#e9efec]" />
        <div className="grid grid-cols-3 gap-3">
          <div className="h-10 animate-pulse rounded bg-[#e9efec]" />
          <div className="h-10 animate-pulse rounded bg-[#e9efec]" />
          <div className="h-10 animate-pulse rounded bg-[#e9efec]" />
        </div>
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
      <div className="space-y-5">
        <div className="h-96 animate-pulse rounded-lg bg-[#e9efec]" />
        <div className="h-8 w-2/3 animate-pulse rounded bg-[#e9efec]" />
        <div className="h-24 animate-pulse rounded bg-[#e9efec]" />
      </div>
      <div className="h-96 animate-pulse rounded-lg bg-[#e9efec]" />
    </div>
  );
}

export function EmptyProperties({ onReset }: { onReset?: () => void }) {
  return (
    <div className="rounded-lg border border-dashed border-[#c9d3cf] bg-white p-8 text-center">
      <p className="mx-auto max-w-2xl text-lg font-semibold text-[#102a43]">
        No properties found for your selected filters. Try changing the location, budget, or
        property type.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        {onReset ? (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0f6b4f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b563f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4f] focus-visible:ring-offset-2"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset Filters
          </button>
        ) : null}
        <ButtonLink href="/contact" variant="outline">
          Contact Us for Custom Property Options
        </ButtonLink>
      </div>
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="rounded-lg border border-[#f1d5d5] bg-[#fff8f7] p-8 text-center">
      <AlertTriangle className="mx-auto mb-4 h-9 w-9 text-[#b45309]" aria-hidden="true" />
      <p className="mx-auto max-w-2xl text-lg font-semibold text-[#102a43]">
        We couldn&apos;t load properties right now. Please try again or contact us directly.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0f6b4f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b563f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4f] focus-visible:ring-offset-2"
          >
            Retry
          </button>
        ) : null}
        <ButtonLink href={whatsappHref} variant="secondary">
          WhatsApp Now
        </ButtonLink>
        <ButtonLink href={callHref} variant="outline">
          Call Now
        </ButtonLink>
      </div>
    </div>
  );
}
