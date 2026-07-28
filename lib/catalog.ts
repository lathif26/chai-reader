export type BookId = number;

export type Book = Readonly<{
  id: BookId;
  title: string;
  author: string;
}>;

const book = (id: BookId, title: string, author: string): Book => ({ id, title, author });

export const BOOKS: Readonly<Record<BookId, Book>> = {
  7: book(7, "The Second-Best Business Book Ever Written", "Tom Marks"),
  8: book(8, "International Business Strategy", "Alain Verbeke"),
  9: book(9, "AI and ChatGPT Technology in Education", "Kumar Deepak"),
  10: book(10, "The Art of War", "Sun Tzu"),
  12: book(12, "Tales from Indian Classics", "Anant Pai"),
  13: book(13, "International Business", "P. Subba Rao"),
  14: book(14, "The Poet Empress", "Shen Tao"),
  16: book(16, "Tamil Literature", "Tamil Nadu Textbook Board"),
  17: book(17, "Pride and Prejudice", "Jane Austen"),
  18: book(18, "Physics", "H. C. Verma"),
  19: book(19, "The Little Book of Indian Business", "Shashi Tharoor"),
  20: book(20, "UPSC Civil Services", "Disha Experts"),
  21: book(21, "Web Technology", "Saroj Pandey"),
  26: book(26, "The Rules We Live By", "Destiny A. Dante Land"),
  27: book(27, "Tech Dot Com", "Ravi Mahajan"),
  28: book(28, "Chat GPT for Beginners", "Andrew Wright"),
  30: book(30, "The Adventures of Tom Sawyer", "Mark Twain"),
  33: book(33, "What If This Is Grief", "Katy Parker"),
  34: book(34, "Why Women Don't Talk Money", "Marion N. Swenson"),
  35: book(35, "The Past Is Rising", "Kathryn Bywaters"),
  36: book(36, "Our Promised Fate", "J. D. Cole"),
  37: book(37, "Sleeping Volcano", "J. Doe"),
  38: book(38, "Start Your Own Business", "Entrepreneur Press"),
  39: book(39, "Harry Potter and the Cursed Child", "J. K. Rowling"),
  40: book(40, "I Know How This Story Ends", "Nate Roberts"),
  41: book(41, "Thirukkural", "Thiruvalluvar"),
  42: book(42, "The Rebirth of You", "Megan Austin"),
  43: book(43, "Sherlock Holmes", "Sir Arthur Conan Doyle"),
  44: book(44, "The Universe and Dr. Einstein", "Lincoln Barnett"),
  45: book(45, "Secrets of the Dhampir", "Renee Joiner"),
  46: book(46, "Cursed Desire", "G. Bailey"),
  48: book(48, "Memory", "A. J. Rivers"),
  49: book(49, "The Battle for the Fae King's Throne", "Elise Kova"),
  50: book(50, "Poet Empress", "Shen Tao"),
  51: book(51, "A Girl Named Harper", "Kara Jefferies"),
  52: book(52, "UI/UX Mastery Guide for Beginners", "Cucurbita Flo"),
  53: book(53, "A Million to One", "Tony Faggioli"),
  54: book(54, "Death Checked Out", "Leah Dobrinska"),
  55: book(55, "A Reader's Journey", "Chai Reader"),
  56: book(56, "Stories for Everyone", "Chai Reader"),
  57: book(57, "Find Your Buried Treasure", "Kate Searle"),
  58: book(58, "Indian Polity", "M. Laxmikanth"),
  59: book(59, "Death Before Breakfast", "George Bellairs"),
  60: book(60, "Learn English in 30 Days", "Mohini Manohar"),
  61: book(61, "The Richest Man in Babylon", "George S. Clason"),
  62: book(62, "Curtain Call", "Denise Grover Swank"),
  63: book(63, "The Greatest Books of Ancient India", "Pradeep Chakravarthy"),
  64: book(64, "Looking for La La", "Ellie Campbell"),
  65: book(65, "Five Feet Apart", "Rachael Lippincott"),
};

export type ShelfDefinition = Readonly<{
  id: string;
  title: string;
  bookIds: readonly BookId[];
}>;

export const SHELVES: readonly ShelfDefinition[] = [
  { id: "new-arrivals", title: "New Arrivals", bookIds: [48, 43, 51, 39, 59, 59] },
  { id: "our-best-sellers", title: "Our Best Sellers", bookIds: [53, 61, 40, 48, 51] },
  { id: "crime-fiction", title: "Crime Fiction", bookIds: [35, 45, 49, 36, 46, 46] },
  { id: "non-fiction-books", title: "Non Fiction Books", bookIds: [34, 33, 44, 26, 37, 42] },
  { id: "academics", title: "Academics", bookIds: [58, 20, 18, 16, 60, 42] },
  { id: "business", title: "Business", bookIds: [7, 13, 38, 19, 8, 7] },
  { id: "tech-books", title: "Tech Books", bookIds: [27, 21, 28, 9, 52, 27] },
  { id: "classics", title: "Classics", bookIds: [12, 14, 50, 17, 51] },
];

const COVER_OVERRIDES: Readonly<Record<BookId, string>> = {
  40: "/assets/best-sellers/i-know-how-this-story-ends.png",
  48: "/assets/best-sellers/memory.png",
  51: "/assets/best-sellers/a-girl-named-harper.png",
  53: "/assets/best-sellers/a-million-to-one.png",
  61: "/assets/best-sellers/the-richest-man-in-babylon.png",
};

export const assetFor = (id: number): string =>
  `/assets/pdf-originals/source-${String(id).padStart(2, "0")}.webp`;

export const coverFor = (id: BookId): string => COVER_OVERRIDES[id] ?? assetFor(id);

export const getBook = (id: BookId): Book | undefined => BOOKS[id];

export const BOOK_RECOMMENDATION_IDS: readonly BookId[] = [35, 40, 43, 48, 51, 53];

export const RECOMMENDATION_CAROUSEL = [
  { tone: "peach", bookIds: [65, 63, 64, 62] },
  { tone: "blue", bookIds: [57, 54, 55, 56] },
  { tone: "yellow", bookIds: [39, 48, 43, 59] },
] as const;
