import React, { useState } from 'react';
import ReviewsList from './ReviewsList';
import { books } from '../data/books';


export default function BookCard({ book }) {
    return (
        <div className="card shadow-sm">
            <div className="row">
                <div className="col-md-4 d-flex flex-column align-items-center">
                    <h3 className="text-center">{book.title}</h3>
                </div>
                <div className="col-md-8 d-flex flex-column align-items-center ">
                    <div className="card-body">
                        <div className="d-flex justify-content-between mb-3">
                            <span className="badge bg-primary fs-6 ">Жанр: {book.genre}</span>
                            <span className="badge bg-primary fs-6 ms-3">{book.pages} страниц.</span>
                        </div>
                        <div className="mt-3">
                            <div className="d-flex flex-column justify-content-between align-items-center mb-3">
                                <h5>Рецензии: {book.reviews.length}</h5>
                                <ReviewsList reviews={book.reviews} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}