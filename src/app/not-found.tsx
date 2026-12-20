import { BtnLink } from "@/components/ui";
import { notFound as copy } from "@/content/shared";

export default function NotFound() {
  return (
    <section className="on-dark bg-ink py-28 text-white" data-hero>
      <div className="wrap">
        <h1 className="mb-4 text-h1 uppercase">{copy.title}</h1>
        <p className="mb-8 max-w-[56ch] text-lede text-soft">{copy.text}</p>
        <BtnLink href="/" variant="primary">
          {copy.button}
        </BtnLink>
      </div>
    </section>
  );
}
