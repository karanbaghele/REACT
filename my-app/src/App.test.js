import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('adds a trimmed task with Enter and clears the input', () => {
  render(<App />);
  const input = screen.getByLabelText('New task');

  act(() => { userEvent.type(input, '  Buy milk  {enter}'); });

  expect(screen.getByText('Buy milk', { selector: 'li' }).textContent).toBe('Buy milk');
  expect(input).toHaveValue('');
});

test('ignores empty and whitespace-only tasks but accepts a task from the Add button', () => {
  const { container } = render(<App />);
  const input = screen.getByLabelText('New task');
  const add = screen.getByText('ADD', { selector: 'button' });
  const initialCount = container.querySelectorAll('ol > li').length;

  act(() => { userEvent.click(add); });
  act(() => { userEvent.type(input, '   '); });
  act(() => { userEvent.click(add); });
  expect(container.querySelectorAll('ol > li')).toHaveLength(initialCount);

  act(() => { userEvent.clear(input); });
  act(() => { userEvent.type(input, 'Call Alex'); });
  act(() => { userEvent.click(add); });
  expect(screen.getByText('Call Alex', { selector: 'li' })).toBeInTheDocument();
  expect(container.querySelectorAll('ol > li')).toHaveLength(initialCount + 1);
});
