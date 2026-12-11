import { useEffect, useState } from "react";
import axios from "axios";
import "./ReviewSection.css";
const API_URL = "http://localhost:5000/api";
axios.defaults.withCredentials = true;
function ReviewSection({movieId}) {
    const [rating, setRating] = useState("5");
    const [comment, setComment] = useState("");
    const [reviews, setReviews] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        async function getReviews() {
            try {
                const response = await axios.get(
                    `${API_URL}/reviews/${movieId}`
                );
                setReviews(response.data);
            } catch(err) {
                console.error("Error fetching reviews:", err);
            }
        }
        if(movieId) {
            getReviews();
        }
    }, [movieId]);

    async function handleSubmit(event) {
        event.preventDefault();

        if (comment.trim() === "") {
            alert("Must write a review first.");
            return;
        }

        if(editingIndex !== null) {
            try {
                await axios.put(
                    `${API_URL}/reviews/${reviews[editingIndex]._id}`, {
                        rating: Number(rating),
                        comment: comment
                    }
                );
                const updatedReviews = [...reviews];
                updatedReviews[editingIndex] = {
                    ...updatedReviews[editingIndex],
                    rating: rating,
                    comment: comment
                };
                setReviews(updatedReviews);
                setEditingIndex(null);
            } catch(err) {
                console.error("Error updating review:", err);
                alert("Error updating review, try again.");
                return;
            }
        } else {
            try {
                const response = await axios.post(`${API_URL}/reviews`, {
                    movie: movieId,
                    rating: Number(rating),
                    comment: comment
                });
                setReviews([...reviews, response.data]);
            } catch(err) {
                console.error("Error adding review:", err);
                alert("Error saving review, try again.");
                return;
            }
        }
        setComment("");
        setRating("5");
        setShowForm(false);
    }

    return (
        <div className="review-section">
            <button
                type="button"
                onClick={() => setShowForm(!showForm)}
            >
                {showForm ? "Cancel" : "Write a Review"}
            </button>

            {showForm && (
                <form onSubmit={handleSubmit}>
                    <h2>Write a Review</h2>

                    <label>Rating:</label>

                    <select
                        value={rating}
                        onChange={(event) => setRating(event.target.value)}
                    >
                        <option value="1">1 Star</option>
                        <option value="2">2 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="5">5 Stars</option>
                    </select>

                    <br />

                    <label>Write your review:</label>
                    <br />

                    <textarea
                        value={comment}
                        onChange={(event) => setComment(event.target.value)}
                        placeholder="Write your thoughts about this movie..."
                    />

                    <br />

                    <button type="submit">
                        {editingIndex !== null ? "Save Changes" : "Submit Review"}
                    </button>
                </form>
            )}

            <h2>Movie Reviews</h2>

            {reviews.map((review, index) => (
                <div key={review._id}>
                    <h3>{review.user?.username || "Unknown User"}</h3>

                    <p>Rating: {"★".repeat(Number(review.rating))}</p>

                    <p>{review.comment}</p>

                    <p>Date: {new Date(review.createdAt).toLocaleDateString()}</p>

                    <button
                        type="button"
                        onClick={() => {
                            setRating(review.rating);
                            setComment(review.comment);
                            setEditingIndex(index);
                            setShowForm(true);
                        }}
                    >
                        Edit Review
                    </button>

                    <button
                        type="button"
                        onClick={async() => {
                            try {
                                await axios.delete(`${API_URL}/reviews/${review._id}`);

                                setReviews(reviews.filter((item, i) => i !== index));
                                if(editingIndex === index) {
                                    setEditingIndex(null);
                                    setComment("");
                                    setRating("5");
                                    setShowForm(false);
                                }
                            } catch(err) {
                                console.error("Error deleting review:", err);
                                alert("Error deleting review, try again.");
                            }
                        }}
                    >
                        Delete Review
                    </button>

                    <hr />
                </div>
            ))}

            {reviews.length === 0 && <p>No reviews yet.</p>}
        </div>
    );
}

export default ReviewSection;