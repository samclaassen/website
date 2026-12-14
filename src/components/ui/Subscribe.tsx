import { newsletterConfigured } from "@/lib/newsletter";
import { SubscribeForm } from "./SubscribeForm";

/**
 * "The keeping list" signup. Renders nothing until a newsletter provider is configured
 * (see src/lib/newsletter.ts), so the site never shows a form that goes nowhere.
 * `source` is the page the signup came from; it is passed to the provider as a tag.
 */
export function SubscribeSection({ source }: { source: string }) {
  if (!newsletterConfigured()) return null;
  return (
    <section aria-labelledby="subscribe-heading" className="wrap py-20">
      <div className="card-texture mx-auto max-w-[860px] px-6 py-10 text-center sm:px-12 sm:py-12">
        <p className="lab">The keeping list</p>
        <h2 id="subscribe-heading" className="display text-[30px] sm:text-[36px] leading-tight mt-3 text-balance">
          New pieces, price drops and restocks, once a month at most.
        </h2>
        <p className="mt-4 text-[17px] text-caption max-w-[52ch] mx-auto">
          We re-check prices and stock on the pieces we list. One short letter tells you what changed: new pieces
          that pass the Standard, prices that dropped, pieces back in stock and new care guides. No ads, no selling
          your address, unsubscribe any time.
        </p>
        <SubscribeForm source={source} />
      </div>
    </section>
  );
}
