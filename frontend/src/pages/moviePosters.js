const demoPosters = {
    'Mad Max: Fury Road|2015': 'mad-max-fury-road.jpg',
    'The Grand Budapest Hotel|2014': 'grand-budapest.jpeg',
    'The Shawshank Redemption|1994': 'shawshank.jpg',
    'The Lighthouse|2019': 'the-lighthouse.jpg',
    'Arrival|2016': 'arrival.JPG',
    'Interstellar|2014': 'interstellar.jpg'
};

export function getMoviePoster(movie) {
    const filename = demoPosters[`${movie.title}|${movie.year}`];
    return filename ? `${process.env.PUBLIC_URL}/posters/${filename}` : null;
}

const backdrops = {
    'Mad Max: Fury Road|2015': 'mad-max-slide.jpg',
    'The Grand Budapest Hotel|2014': 'grand-budapest-slide.jpg',
    'The Shawshank Redemption|1994': 'shawshank-slide.jpg',
    'The Lighthouse|2019': 'lighthouse-slide.jpg',
    'Arrival|2016': 'arrival-slide.jpg',
    'Interstellar|2014': 'interstellar-slide.png'
};

export function getMovieBackdrop(movie) {
    const filename = backdrops[`${movie.title}|${movie.year}`];
    return filename
        ? `${process.env.PUBLIC_URL}/backdrops/${filename}`
        : getMoviePoster(movie);
}