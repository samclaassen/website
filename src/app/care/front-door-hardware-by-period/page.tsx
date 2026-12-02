import Link from "next/link";
import { CreditedImage } from "@/components/media/CreditedImage";
import { JsonLd } from "@/components/seo/JsonLd";
import { FRONT_DOOR_HARDWARE } from "@/data/front-door-hardware";
import { breadcrumbJsonLd, generatePageMetadata, webPageJsonLd } from "@/lib/seo";
import { SITE_IMAGES, sitePhoto } from "@/lib/site-images";

const { path, title, description, checkedAt } = FRONT_DOOR_HARDWARE;
const catalogPlate = sitePhoto(SITE_IMAGES.frontDoorHardware);
const preservationGuide =
  "https://www.apps.mdah.ms.gov/drg/lhd/Cleveland%20Design%20Review%20Guidelines.pdf#page=98";

export const metadata = generatePageMetadata({ title, description, path });

const styles = [
  {
    name: "Late Victorian",
    look: "On a carved or glazed Queen Anne or Eastlake door, try a patterned bronze knob with a matching backplate. Pick up one line or motif from the door trim.",
    example:
      "An 1887 Portland house yielded a bronze Eastlake strike plate with a butterfly motif. The strike is the piece on the jamb that receives the latch. Its ornament shows how far the detailing could extend.",
    source: "Architectural Heritage Center’s Dunne House collection",
    href: "https://visitahc.org/featured-collection/donation-of-beautiful-hardware-from-thenbsphistoric-david-m-dunne-house",
  },
  {
    name: "Craftsman",
    look: "For a bungalow with square upper lights and straightforward woodwork, start with a slim rectangular plate and a simple knob or pull. Let the glass and joinery set the proportions.",
    example:
      "At Seattle’s Burwell House, an early Arts and Crafts example, the exterior front door has a thumb-operated pull on a long black Sargent plate with decoration at both ends. Surviving hardware can point you toward a more ornamented choice.",
    source: "Burwell House hardware survey, p. 9",
    href: "https://www.seattle.gov/documents/Departments/Neighborhoods/HistoricPreservation/Landmarks/2025/LPB041625BurwellHouseSUPPINFO.pdf#page=9",
  },
  {
    name: "Colonial Revival",
    look: "For a paneled door with a classical surround, start with a round knob on a small circular plate or a compact, symmetrical pull plate. A rope border adds detail without taking over the entrance.",
    example:
      "Yale & Towne’s 1897 catalog shows two thumb-operated pulls under its Colonial heading. Hingham has a straight, rope-edged plate. Plymouth has scrolls at the top and a shaped foot.",
    source: "Yale & Towne’s Art Metal Work catalog, p. 160",
    href: catalogPlate.sourceUrl,
  },
];

export default function FrontDoorHardwarePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ title, description, path })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Care & Keeping", href: "/care" },
          { name: "Front-door hardware by period", href: path },
        ])}
      />

      <nav aria-label="Breadcrumb" className="wrap pt-8">
        <ol className="flex flex-wrap gap-2 lab">
          <li><Link href="/care" className="hover:text-terracotta">Care &amp; Keeping</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">Front-door hardware by period</li>
        </ol>
      </nav>

      <article className="wrap max-w-[860px] pb-20 pt-8 sm:pt-10">
        <header>
          <h1 className="display font-light text-[40px] sm:text-[56px] leading-[1.05] text-balance">{title}</h1>
          <p className="mt-6 text-[20px] leading-[1.6]">
            Keep original hardware that can be repaired. If it is missing, start with a patterned bronze knob
            and matching plate for an ornate late-Victorian door, a plain rectangular plate for a restrained
            Craftsman bungalow, or a round knob and circular plate for a paneled Colonial Revival entry. Let
            surviving fittings or old screw holes guide the shape, and match the existing lock and door
            cutouts before choosing a finish.
          </p>
          <p className="mt-4 text-[16px] text-caption">
            <a className="link-underline" href={preservationGuide}>Cleveland, Mississippi’s preservation guidelines for entrance doors</a>
            {" · Sources checked "}<time dateTime={checkedAt}>December 2, 2026</time>
          </p>
        </header>

        <section aria-labelledby="periods" className="prose-lh text-[18px]">
          <h2 id="periods">Three styles and their door hardware</h2>
          <p>
            These starting points are for U.S. houses. The documented examples show what was installed
            or sold in the period. If you have an old photograph or surviving fittings, use those to narrow your choice.
          </p>
          <table aria-labelledby="periods" className="mt-5 w-full border-collapse text-left text-[16px] leading-relaxed">
            <thead>
              <tr className="border-b border-line align-top">
                <th scope="col" className="w-[28%] py-3 pr-3 sm:pr-6">House style</th>
                <th scope="col" className="py-3">What to look for and why</th>
              </tr>
            </thead>
            <tbody>
              {styles.map((style) => (
                <tr key={style.name} className="border-b border-line align-top">
                  <th scope="row" className="py-4 pr-3 sm:pr-6">{style.name}</th>
                  <td className="py-4">
                    <p>{style.look}</p>
                    <p>{style.example} <a href={style.href}>{style.source}</a></p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <CreditedImage
          photo={catalogPlate}
          sizes="(max-width: 420px) 90vw, 360px"
          frame="aspect-[5/8]"
          className="mt-8 max-w-[360px]"
        />

        <section aria-labelledby="fit" className="prose-lh text-[18px]">
          <h2 id="fit">Check the existing door before choosing a set</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-6">
            <li>
              <strong>Record what survives.</strong> Photograph both faces, the edge and the jamb. Old screw
              holes, a paint outline or a matching side door can help narrow the original plate size and shape.
            </li>
            <li>
              <strong>Identify the lock.</strong> A rim lock sits on the door face, a mortise lock occupies a
              pocket in the edge, and a tubular set uses round bored holes. Bring photographs and measurements
              to a restoration locksmith if you plan to retain an old lock and replace only the trim.
            </li>
            <li>
              <strong>Match the measurements.</strong> Record door thickness, backset (edge to the center of
              the lock or knob), hole spacing and the width of the flat wood where the plate will sit.
              For a mortise lock, also note the pocket size and the spacing from spindle to keyhole or cylinder.
              Compare with the exact maker’s template before drilling.
            </li>
          </ol>
          <p className="mt-4">
            <a href="https://www.emtek.com/support/glossary/">Emtek’s door hardware glossary</a>
            {" · "}
            <a href="https://www.emtek.com/blog/proper-tubular-door-prep/">Emtek’s guide to measuring tubular door preparation</a>
          </p>
          <p>
            Once you know the fit, use the{" "}
            <Link href="/buy-it-for-life/solid-brass-door-hardware">solid brass and bronze door hardware comparison</Link>
            {" "}to assess repairability and guarantees, or read{" "}
            <Link href="/care/brass-and-bronze">how to care for brass and bronze without stripping the patina</Link>
            {" "}if you are keeping an existing set.
          </p>
        </section>
      </article>
    </>
  );
}
