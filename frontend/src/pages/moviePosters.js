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