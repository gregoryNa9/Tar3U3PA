import { render, screen, fireEvent } from '@testing-library/react';
import App from '../src/App';

test('renders post form', () => {
  render(<App />);
  expect(screen.getByRole('textbox')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /publicar/i })).toBeInTheDocument();
});
