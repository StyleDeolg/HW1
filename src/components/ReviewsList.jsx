import React from 'react';
import ReviewCard from './ReviewCard';

export default function ReviewsList({ reviews }) {
    if (reviews.length === 0) {
        return (
            <div className="text-center text-muted py-4">
                <p>Пока нет рецензий. Будьте первым!</p>
            </div>
        );
    }

    return (
        <div className="d-flex flex-column gap-3 overflow-auto pb-2" style={{ maxWidth: "100%" }}>
            {reviews.map(review => (
                <ReviewCard key={review.id} review={review} />
            ))}
        </div>
    );
}