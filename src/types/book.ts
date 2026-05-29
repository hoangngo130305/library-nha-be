export interface Book {
  id: string;
  title: string;
  author: string;
  publishYear: number;
  publisher: string;
  categoryId: string;
  categoryName: string;
  description: string;
  coverImage: string;
  shelfLocation: string;
  totalCopies: number;
  availableCopies: number;
  pages: number;
  isbn?: string;
  tags: string[];
  isFeatured?: boolean;
  isNew?: boolean;
}

export interface BookFilter {
  search: string;
  categoryId: string;
  availability: 'all' | 'available' | 'unavailable';
}
