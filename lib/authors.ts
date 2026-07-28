import type { BookId } from "./catalog";

export type Author = Readonly<{
  slug: string;
  name: string;
  portraitId: number;
  bio: string;
  genres: readonly string[];
  releaseIds: readonly BookId[];
}>;

const baseReleases = [39, 35, 43, 49, 48, 45, 46, 51, 53, 59] as const;

export const AUTHORS: Readonly<Record<string, Author>> = {
  "jk-rowling": {
    slug: "jk-rowling", name: "J. K. Rowling", portraitId: 23,
    bio: "British author best known for creating the Harry Potter series, one of the most popular and influential fantasy stories in the world.",
    genres: ["Classic", "Books to read", "Historical Fiction", "Literary Fiction"], releaseIds: baseReleases,
  },
  "chetan-bhagat": {
    slug: "chetan-bhagat", name: "Chetan Bhagat", portraitId: 11,
    bio: "Indian author, columnist and screenwriter whose contemporary novels explore ambition, friendship, family and a rapidly changing India.",
    genres: ["Contemporary", "Indian Fiction", "Coming of Age"], releaseIds: [64, 57, 53, 40, 62, 35, 48, 54, 59, 65],
  },
  "arundhati-roy": {
    slug: "arundhati-roy", name: "Arundhati Roy", portraitId: 25,
    bio: "Indian author and essayist celebrated for lyrical, politically engaged writing about memory, belonging, justice and the natural world.",
    genres: ["Literary Fiction", "Essays", "Indian Literature"], releaseIds: [17, 14, 50, 34, 33, 44, 37, 42, 63, 12],
  },
  ashwin: {
    slug: "ashwin", name: "Ashwin", portraitId: 15,
    bio: "A thoughtful contemporary storyteller whose work brings together history, imagination and the enduring power of Indian narrative traditions.",
    genres: ["Indian Fiction", "History", "Adventure"], releaseIds: [12, 63, 41, 20, 58, 16, 14, 50, 19, 38],
  },
  "r-k-narayan": {
    slug: "r-k-narayan", name: "R. K. Narayan", portraitId: 15,
    bio: "One of India's most beloved novelists, known for warm, gently comic stories of ordinary life and unforgettable characters.",
    genres: ["Classic", "Indian Fiction", "Short Stories"], releaseIds: [12, 17, 41, 63, 14, 50, 19, 58, 16, 20],
  },
  "william-shakespeare": {
    slug: "william-shakespeare", name: "William Shakespeare", portraitId: 32,
    bio: "English playwright and poet whose dramas, comedies and sonnets continue to shape literature and performance around the world.",
    genres: ["Classic", "Drama", "Poetry"], releaseIds: [30, 17, 43, 36, 45, 46, 49, 35, 54, 59],
  },
  "sun-tzu": {
    slug: "sun-tzu", name: "Sun Tzu", portraitId: 29,
    bio: "Ancient Chinese military strategist and philosopher traditionally credited with The Art of War, a timeless study of leadership and strategy.",
    genres: ["Classic", "Philosophy", "Strategy"], releaseIds: [10, 61, 44, 26, 38, 19, 63, 12, 58, 20],
  },
  thiruvalluvar: {
    slug: "thiruvalluvar", name: "Thiruvalluvar", portraitId: 31,
    bio: "Revered Tamil poet and philosopher whose Thirukkural distills enduring wisdom on virtue, prosperity, love and the art of living.",
    genres: ["Classic", "Tamil Literature", "Poetry"], releaseIds: [41, 16, 12, 14, 50, 63, 17, 44, 26, 42],
  },
};

export const getAuthor = (slug: string): Author | undefined => AUTHORS[slug];

export const authorSlug = (name: string): string =>
  name.toLowerCase().replaceAll(".", "").trim().replaceAll(" ", "-");

export const FAMOUS_AUTHORS = [
  { slug: "jk-rowling", portraitId: 23 },
  { slug: "chetan-bhagat", portraitId: 11 },
  { slug: "jk-rowling", portraitId: 22 },
  { slug: "arundhati-roy", portraitId: 25 },
  { slug: "ashwin", portraitId: 15 },
  { slug: "jk-rowling", portraitId: 23 },
] as const;

export const SPEAK_WITH_AUTHORS = [
  { slug: "william-shakespeare", bookId: 30 },
  { slug: "sun-tzu", bookId: 10 },
  { slug: "thiruvalluvar", bookId: 41 },
] as const;
