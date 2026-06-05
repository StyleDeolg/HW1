import BookCard from "../../src/components/BookCard"
import { books } from "../data/books";

export default function Task1() {
    return (
        <div className="container">
            <div className="row text-center">
                <h1>Мои любимые книги</h1>
            </div>
            <div className="row g-4">
                {books.map(book =>
                (
                    <div className="col-12" key={book.id}>
                        <BookCard book={book} />
                    </div>
                )
                )}
            </div>
        </div>
    );
}