class Book {
  private id: number;
  private title: string;
  private author: string;

  constructor(id: number, title: string, author: string) {
    this.id = id;
    this.title = title;
    this.author = author;
  }

  public getId(): number {
    return this.id;
  }

  public getTitle(): string {
    return this.title;
  }

  public getAuthor(): string {
    return this.author;
  }
}

class Library {
  private books: Book[] = [];
  public addBook(book: Book): void {
    this.books.push(book);
  }
  public viewBooks(): void {
    console.log("Danh sách sách trong thư viện:");
    this.books.forEach((book, index) => {
      console.log(
        `${
          index + 1
        }. [ID: ${book.getId()}] ${book.getTitle()} - Tác giả: ${book.getAuthor()}`
      );
    });
  }
}
const book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
const book2 = new Book(2, "Lão Hạc", "Nam Cao");
const book3 = new Book(3, "Tắt Đèn", "Ngô Tất Tố");
const book4 = new Book(4, "Số Đỏ", "Vũ Trọng Phụng");
const book5 = new Book(5, "Những Ngày Thơ Ấu", "Nguyên Hồng");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.viewBooks();
