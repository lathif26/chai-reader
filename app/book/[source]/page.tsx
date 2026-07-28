import { DetailShell } from "../../../components/detail-shell";
import { FavoriteButton } from "../../../components/favorite-button";
import { Icon } from "../../../components/icons";
import { notFound } from "next/navigation";
import {
  BOOKS,
  BOOK_RECOMMENDATION_IDS,
  coverFor,
  getBook,
} from "../../../lib/catalog";

type BookPageProps = Readonly<{ params: { source: string } }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(BOOKS).map(source => ({ source }));
}

export default function BookDetailPage({ params }: BookPageProps) {
  const source = Number(params.source);
  const selectedBook = getBook(source);

  if (!selectedBook) {
    notFound();
  }

  const suggestions = BOOK_RECOMMENDATION_IDS
    .filter(id => id !== source)
    .slice(0, 5)
    .map(id => getBook(id))
    .filter(book => book !== undefined);

  return (
    <DetailShell>
      <main className="detailMain">
        <header className="detailTop">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/#browse">Browse</a><span>›</span><strong>{selectedBook.title}</strong>
          </nav>
          <div className="detailActions">
            <FavoriteButton label={selectedBook.title} />
            <button type="button" aria-label="Shopping cart"><Icon name="cart" /></button>
            <button type="button" className="detailLogin">Login</button>
          </div>
        </header>

        <div className="bookIntro">
          <aside className="introCover">
            <img src={coverFor(source)} alt={`Cover of ${selectedBook.title}`} />
            <div><button type="button">Read</button><button type="button">Chat Now</button></div>
          </aside>

          <article className="introCopy">
            <header className="titleLine">
              <div>
                <h1>{selectedBook.title}</h1>
                <p>Written by : <a href="#author">{selectedBook.author}</a></p>
              </div>
              <FavoriteButton label={selectedBook.title} />
            </header>

            <div className="chips">
              {["Classic", "Books to read", "Historical Fiction", "Literary Fiction"].map(tag => <span key={tag}>{tag}</span>)}
            </div>

            <section className="detailSection">
              <h2>About the Book</h2>
              <p>A thoughtful and absorbing story, <em>{selectedBook.title}</em> invites readers into a richly imagined world shaped by courage, choice, and the quiet turns that change a life. {selectedBook.author} brings memorable characters and an assured voice to a narrative that rewards both curiosity and reflection.</p>
              <button type="button" className="readMore">Read more⌄</button>
            </section>

            <section className="detailSection productDetails">
              <h2>Product Details</h2>
              <dl>
                <div><dt>Publisher :</dt><dd>Ailaysa</dd></div>
                <div><dt>Publication date :</dt><dd>21 December 2025</dd></div>
                <div><dt>Language :</dt><dd>English</dd></div>
                <div><dt>Print length :</dt><dd>{160 + (source % 8) * 24} pages</dd></div>
              </dl>
            </section>

            <section className="detailSection" id="author">
              <h2>About the Author</h2>
              <div className="authorBio">
                <img src="/assets/pdf-originals/source-23.webp" alt={`Portrait representing ${selectedBook.author}`} />
                <div>
                  <h3>{selectedBook.author}</h3>
                  <p>{selectedBook.author} is an acclaimed storyteller whose work pairs intimate character studies with an enduring curiosity about the world. Their books are known for clarity, warmth, and stories that stay with readers.</p>
                  <button type="button" className="readMore">Read more⌄</button>
                </div>
              </div>
            </section>

            <section className="detailSection reviews">
              <h2>Reviews</h2>
              {[{ name: "Vinaja", portraitId: 22 }, { name: "Vinija", portraitId: 25 }].map(review => (
                <article key={review.name}>
                  <img src={`/assets/pdf-originals/source-${review.portraitId}.webp`} alt="" />
                  <div><h3>{review.name}</h3><p>A beautifully paced book with memorable details and an inviting voice. I found myself thinking about it long after the final page.</p></div>
                </article>
              ))}
            </section>

            <section className="detailSection suggestions">
              <h2>You might also like</h2>
              <div>{suggestions.map(book => (
                <article key={book.id}>
                  <div><img src={coverFor(book.id)} alt={`Cover of ${book.title}`} /><FavoriteButton label={book.title} /></div>
                  <h3>{book.title}</h3><a href={`/book/${book.id}`}>{book.author}</a>
                </article>
              ))}</div>
            </section>
          </article>
        </div>
      </main>
    </DetailShell>
  );
}
