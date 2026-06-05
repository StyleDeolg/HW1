export default function ReviewCard({ review }) {
    return (
        <div className="card bg-light" style={{ minWidth: 250, maxWidth: 280 }}>
            <div className="card-body">
                <div className="d-flex align-items-center  mb-2">
                    <h6 className="card-title mb-0">{review.author}</h6>
                    <p className="card-text ms-3">{review.text}</p>
                </div>
            </div>
        </div>
    );
}


