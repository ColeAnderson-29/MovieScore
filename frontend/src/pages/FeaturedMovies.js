import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMovieBackdrop, getMoviePoster } from './moviePosters';

const slideDuration = 4300;

export default function FeaturedMovies({ movies }) {
    const featured = movies.filter(movie => getMoviePoster(movie)).slice(0, 6);
    const count = featured.length;
    const [index, setIndex] = useState(0);
    const [rotating, setRotating] = useState(() => (
        !window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    ));
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);

    useEffect(() => {
        if (!rotating || hovered || focused || count < 2) return;

        const timer = window.setInterval(() => {
            setIndex(current => (current + 1) % count);
        }, slideDuration);

        return () => window.clearInterval(timer);
    },  [rotating, hovered, focused, count]);

        if (count === 0) return null;

        const activeIndex = index % count;
        const movie = featured[activeIndex];

        function moveSlide(offset) {
            setIndex(current => (current % count + offset + count) % count);
        }

        return (
            <section
                className="featured-movies"
                aria-label="Featured movies"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onFocus={() => setFocused(true)}
                onBlur={event => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        setFocused(false);
                    }
                }}
            >
                <img
                    key={movie._id}
                    className="featured-art"
                    src={getMovieBackdrop(movie)}
                    alt=""
                    onError={(event) => {
                        const poster = getMoviePoster(movie);
                        if (poster && !event.currentTarget.src.endsWith(poster)) {
                            event.currentTarget.src = poster;
                        }
                    }}
                />

                <div className="featured-copy">
                    <p>{movie.genre} · {movie.year}</p>
                    <h2>{movie.title}</h2>
                    <Link className="button" to={`/movies/${movie._id}`}>
                        More info
                    </Link>
                </div>

                {count > 1 && (
                <>
                    <button
                        className="featured-arrow featured-prev"
                        type="button"
                        aria-label="Previous featured movie"
                        onClick={() => moveSlide(-1)}
                    >
                        ‹
                    </button>
                    <button
                        className="featured-arrow featured-next"
                        type="button"
                        aria-label="Next featured movie"
                        onClick={() => moveSlide(1)}
                    >
                        ›
                    </button>

                    <div className="featured-controls">
                        <div className="featured-dots">
                            {featured.map((film, position) => (
                                <button
                                    className="featured-dot"
                                    key={film._id}
                                    type="button"
                                    aria-label={`Show ${film.title}, ${position + 1} of ${count}`}
                                    aria-current={position === activeIndex ? 'true' : undefined}
                                    onClick={() => setIndex(position)}
                                />
                            ))}
                        </div>
                        <button
                            className="featured-toggle"
                            type="button"
                            onClick={() => setRotating(current => !current)}
                        >
                            {rotating ? 'Pause rotation' : 'Start rotation'}
                        </button>
                    </div>
                </>
                )}
        </section>
    );
}