class Book {
  private name: string;
  private author: string;

  constructor(name: string, author: string) {
    this.name = name;
    this.author = author;
  }
  public getInfo(): string {
    return `Tên sách: ${this.name}, Tác giả: ${this.author}`;
  }
}
class Library {
  private books: Book[] = [];
  public addBook(book: Book): void {
    this.books.push(book);
  }

  public showBooks(): void {
    console.log("Danh sách sách trong thư viện:");
    for (let book of this.books) {
      console.log(book.getInfo());
    }
  }
}

let book1 = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
let book2 = new Book("Đại phụng đả canh nhân", "Chưa biết");
let book3 = new Book("Harry Potter", "J.K. Rowling");
let book4 = new Book("Cthulu", "H.P. Lovecraft");
let book5 = new Book("Già Thiên", "Thái Động");
let myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);
myLibrary.showBooks();
