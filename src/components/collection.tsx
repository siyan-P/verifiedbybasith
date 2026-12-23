import { categories } from "@/content/landing";
import { CategoryLink } from "./category-link";
import { LocalImage } from "./local-image";

type Category = (typeof categories)[number];

function CategoryImage({ category, sizes }: { category: Category; sizes: string }) {
  const { id, width, height, alt } = category;
  return <LocalImage src={`/images/categories/${id}.webp`} width={width} height={height} alt={alt} sizes={sizes} />;
}

export function Collection({ showcase }: { showcase: boolean }) {
  if (!showcase) {
    return (
      <div className="category-grid">
        {categories.map(category => (
          <article key={category.id} className="category" data-reveal>
            <div className="media category-image">
              <CategoryImage category={category} sizes="(min-width: 1600px) 350px, (min-width: 1024px) 23vw, (min-width: 768px) 30vw, 45vw" />
            </div>
            <h3>{category.label}</h3>
            <p>{category.description}</p>
            <CategoryLink id={category.id} label={category.label} />
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="collection-showcase" data-reveal>
      <fieldset className="collection-choices">
        <legend className="sr-only">Vehicle categories</legend>
        {categories.map(({ id, label }, index) => (
          <div className="collection-choice" key={id}>
            <input className="sr-only" type="radio" name="collection-category" id={`collection-${id}`}
              defaultChecked={index === 0} data-choice={index} aria-controls={`category-${id}`} />
            <label htmlFor={`collection-${id}`}>{label}</label>
          </div>
        ))}
      </fieldset>
      <div className="collection-panels">
        {categories.map((category, index) => (
          <article className="collection-panel" key={category.id} id={`category-${category.id}`} data-panel={index}>
            <div className="media collection-visual">
              <CategoryImage category={category} sizes="(min-width: 1600px) 960px, (min-width: 768px) 62vw, 88vw" />
            </div>
            <div className="collection-copy">
              <h3>{category.label}</h3>
              <p>{category.description}</p>
              <CategoryLink id={category.id} label={category.label} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
