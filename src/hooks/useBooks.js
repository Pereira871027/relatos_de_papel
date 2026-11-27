// src/hooks/useBooks.js
import { useEffect, useState } from "react";
import { useStoreContext } from "../context/global/StoreContext";
import { useLanguage } from "../context/language/LanguageContext";

export function useBooks() {
    const { books, searchTerm, setSearchTerm } = useStoreContext();
    const { t } = useLanguage();
    const [filteredBooks, setFilteredBooks] = useState(books);

    useEffect(() => {
        const query = searchTerm.trim().toLowerCase();
        if (!query) {
            setFilteredBooks(books);
            return;
        }

        // Por requerimiento de esta actividad, filtra únicamente por título del libro
        const matches = books.filter((book) =>
            book.title.toLowerCase().includes(query)
        );
        setFilteredBooks(matches);
    }, [books, searchTerm]);

    const getBookById = (id) => {
        return books.find((book) => String(book.id) === String(id)) || null;
    };

    return {
        books,
        filteredBooks,
        searchTerm,
        setSearchTerm,
        getBookById,
    };
}