import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Shopster heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Shopster/i);
  expect(headingElement).toBeInTheDocument();
});
