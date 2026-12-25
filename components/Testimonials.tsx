import { testimonials } from "@/content/site";
import { Section } from "./Section";

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section id="testimonials" title="~/testimonials" lede="Starting with my brother’s resort.">
      <div className="testimonials">
        {testimonials.map((t) => (
          <figure className="testimonial" key={t.by}>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>{t.by}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
