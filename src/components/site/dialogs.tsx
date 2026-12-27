import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { formatPrice, type Listing } from "@/lib/listings";
import { EnquiryForm } from "./enquiry-form";

const content =
  "max-h-[90svh] w-[calc(100%-1.5rem)] gap-0 overflow-y-auto rounded-3xl border-0 bg-card sm:rounded-3xl";

export function PropertyDialog({
  listing,
  onClose,
}: {
  listing: Listing | null;
  onClose: () => void;
}) {
  const [last, setLast] = useState(listing);
  if (listing && listing !== last) setLast(listing);
  const shown = listing ?? last;

  return (
    <Dialog open={!!listing} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className={`${content} max-w-4xl p-0`}>
        {shown && (
          <div className="grid md:grid-cols-2">
            <div className="p-6 md:p-8">
              <img
                src={shown.image}
                alt={shown.name}
                className="aspect-4/3 w-full rounded-2xl object-cover"
              />
              <DialogTitle className="mt-6 text-2xl font-bold tracking-tight">
                {shown.name}
              </DialogTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                {shown.area}, {shown.city} · {shown.type}
              </p>
              <p className="mt-3 font-display text-2xl font-extrabold">
                {formatPrice(shown.price, shown.mode)}
              </p>
              <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
                {[
                  ["Bedrooms", shown.beds],
                  ["Bathrooms", shown.baths],
                  ["Sq ft", shown.sqft.toLocaleString("en-IN")],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-col-reverse rounded-xl bg-background py-3">
                    <dt className="text-[11px] text-muted-foreground">{label}</dt>
                    <dd className="font-display font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
              <DialogDescription className="mt-4 leading-6">
                {shown.description} (Demonstration listing.)
              </DialogDescription>
            </div>
            <div className="border-t p-6 md:border-t-0 md:border-l md:p-8">
              <h3 className="mb-4 text-lg font-bold tracking-tight">Ask about this home</h3>
              <EnquiryForm
                key={shown.id}
                topic={`Property: ${shown.name}`}
                defaultMessage={`I would like to arrange a visit to ${shown.name}.`}
              />
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function AgentDialog({ agent, onClose }: { agent: string | null; onClose: () => void }) {
  return (
    <Dialog open={!!agent} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className={`${content} max-w-lg p-7`}>
        <DialogTitle className="text-2xl font-bold tracking-tight">Contact {agent}</DialogTitle>
        <DialogDescription className="mt-2 mb-5">
          Send a short note and we will pass it on.
        </DialogDescription>
        {agent && <EnquiryForm key={agent} topic={`Agent: ${agent}`} />}
      </DialogContent>
    </Dialog>
  );
}
