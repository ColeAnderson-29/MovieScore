import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

// CRA's Jest resolver predates package subpath exports.
jest.mock('react-router/dom', () => jest.requireActual('../node_modules/react-router/dist/development/dom-export.js'), { virtual: true });
jest.mock('axios', () => ({ get: jest.fn() }));

test('shows the browse page and lists movies from the API', async () => {
  axios.get.mockResolvedValue({
    data: [{ _id: 'arrival', title: 'Arrival', genre: 'Sci-Fi', year: 2016 }],
  });

  render(<App />);

  expect(screen.getByRole('heading', { name: 'Browse movies' })).toBeInTheDocument();
  expect(await screen.findByRole('link', { name: 'Arrival' })).toHaveAttribute('href', '/movies/arrival');
});
