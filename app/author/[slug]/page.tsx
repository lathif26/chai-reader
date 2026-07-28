import { DetailShell } from "../../../components/detail-shell";
import { FavoriteButton } from "../../../components/favorite-button";
import { Icon } from "../../../components/icons";
import { notFound } from "next/navigation";
import { AUTHORS, getAuthor } from "../../../lib/authors";
import { assetFor, coverFor, getBook, type Book } from "../../../lib/catalog";

type AuthorPageProps = Readonly<{ params: { slug: string } }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(AUTHORS).map(slug => ({ slug }));
}

function ReleaseCard({ book, compact = false }: { book: Book; compact?: boolean }) {
  return (
    <article className={compact ? "authorCompactCard" : "authorReleaseCard"}>
      <div className="authorReleaseCover">
        <img src={coverFor(book.id)} alt={`Cover of ${book.title}`} />
        <FavoriteButton label={book.title} />
      </div>
      <div className="authorReleaseCopy">
        <h3>{book.title}</h3>
        <p>by {book.author}</p>
        {compact && <span>A story of courage, discovery and choices that shape a remarkable life.</span>}
        <a href={`/book/${book.id}`}>Read &amp; Chat</a>
      </div>
    </article>
  );
}

export default function AuthorPage({ params }: AuthorPageProps) {
  const author = getAuthor(params.slug);

  if (!author) {
    notFound();
  }

  const releases = author.releaseIds.map(id => getBook(id)).filter(book => book !== undefined);

  return (
    <DetailShell>
      <main className="detailMain authorMain">
        <header className="detailTop">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/#browse">Browse</a><span>›</span><a href="/#famous-authors">Authors</a><span>›</span><strong>{author.name}</strong>
          </nav>
          <div className="detailActions">
            <FavoriteButton label={author.name} />
            <button type="button" aria-label="Shopping cart"><Icon name="cart" /></button>
            <button type="button" className="detailLogin">Login</button>
          </div>
        </header>

        <section className="authorHero">
          <img src={assetFor(author.portraitId)} alt={`Portrait of ${author.name}`} />
          <div>
            <h1>{author.name}</h1>
            <p>{author.bio}</p>
            <div className="chips">{author.genres.map(genre => <span key={genre}>{genre}</span>)}</div>
          </div>
        </section>

        <AuthorCatalog title="Our New Releases" subtitle="Trending books among readers">
          <div className="authorReleaseGrid">{releases.map(book => <ReleaseCard book={book} key={book.id} />)}</div>
        </AuthorCatalog>

        <AuthorCatalog title="More from the library" subtitle="Curated reading for curious minds">
          <div className="authorCompactGrid">{releases.slice(0, 6).map(book => <ReleaseCard book={book} compact key={book.id} />)}</div>
        </AuthorCatalog>
      </main>
    </DetailShell>
  );
}

function AuthorCatalog({ title, subtitle, children }: Readonly<{ title: string; subtitle: string; children: React.ReactNode }>) {
  return (
    <section className="authorCatalog">
      <header><h2>{title}</h2><p>{subtitle}</p></header>
      {children}
    </section>
  );
}
