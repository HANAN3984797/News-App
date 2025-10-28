import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Latest News heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Latest News/i);
  expect(headingElement).toBeInTheDocument();
});

test('renders news articles', () => {
  render(<App />);
  const titleElement = screen.getByText(/Virat Kohli celebrates after scoring first run following double ducks in Australia; fans go wild/i);
  expect(titleElement).toBeInTheDocument();
});
