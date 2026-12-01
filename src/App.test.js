import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('Expense Tracker', () => {
  it('renders the expense tracker heading', () => {
    render(<App />);
    expect(screen.getByText(/expense tracker/i)).toBeInTheDocument();
  });

  it('renders input fields and add button', () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/expense name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/amount/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add expense/i })).toBeInTheDocument();
  });

  it('displays initial total as 0', () => {
    render(<App />);
    expect(screen.getByText(/total: ₹0\.00/i)).toBeInTheDocument();
  });

  it('adds a new expense when form is submitted', () => {
    render(<App />);
    
    const nameInput = screen.getByPlaceholderText(/expense name/i);
    const amountInput = screen.getByPlaceholderText(/amount/i);
    const addButton = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(nameInput, { target: { value: 'Coffee' } });
    fireEvent.change(amountInput, { target: { value: '150' } });
    fireEvent.click(addButton);

    expect(screen.getByText(/coffee/i)).toBeInTheDocument();
    expect(screen.getByText(/total: ₹150\.00/i)).toBeInTheDocument();
  });

  it('calculates total correctly with multiple expenses', () => {
    render(<App />);
    
    const nameInput = screen.getByPlaceholderText(/expense name/i);
    const amountInput = screen.getByPlaceholderText(/amount/i);
    const addButton = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(nameInput, { target: { value: 'Coffee' } });
    fireEvent.change(amountInput, { target: { value: '150' } });
    fireEvent.click(addButton);

    fireEvent.change(nameInput, { target: { value: 'Lunch' } });
    fireEvent.change(amountInput, { target: { value: '250' } });
    fireEvent.click(addButton);

    expect(screen.getByText(/total: ₹400/i)).toBeInTheDocument();
  });

  it('clears input fields after adding expense', () => {
    render(<App />);
    
    const nameInput = screen.getByPlaceholderText(/expense name/i);
    const amountInput = screen.getByPlaceholderText(/amount/i);
    const addButton = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(nameInput, { target: { value: 'Coffee' } });
    fireEvent.change(amountInput, { target: { value: '150' } });
    fireEvent.click(addButton);

    expect(nameInput.value).toBe('');
    expect(amountInput.value).toBe('');
  });

  it('does not add expense when fields are empty', () => {
    render(<App />);
    
    const addButton = screen.getByRole('button', { name: /add expense/i });
    fireEvent.click(addButton);

    expect(screen.queryByText(/delete/i)).not.toBeInTheDocument();
    expect(screen.getByText(/total: ₹0\.00/i)).toBeInTheDocument();
  });

  it('deletes an expense when delete button is clicked', () => {
    render(<App />);
    
    const nameInput = screen.getByPlaceholderText(/expense name/i);
    const amountInput = screen.getByPlaceholderText(/amount/i);
    const addButton = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(nameInput, { target: { value: 'Coffee' } });
    fireEvent.change(amountInput, { target: { value: '150' } });
    fireEvent.click(addButton);

    expect(screen.getByText(/coffee/i)).toBeInTheDocument();

    const deleteButton = screen.getByRole('button', { name: /delete coffee/i });
    fireEvent.click(deleteButton);

    expect(screen.queryByText(/coffee/i)).not.toBeInTheDocument();
    expect(screen.getByText(/total: ₹0\.00/i)).toBeInTheDocument();
  });

  it('updates total when expense is deleted', () => {
    render(<App />);
    
    const nameInput = screen.getByPlaceholderText(/expense name/i);
    const amountInput = screen.getByPlaceholderText(/amount/i);
    const addButton = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(nameInput, { target: { value: 'Coffee' } });
    fireEvent.change(amountInput, { target: { value: '150' } });
    fireEvent.click(addButton);

    fireEvent.change(nameInput, { target: { value: 'Lunch' } });
    fireEvent.change(amountInput, { target: { value: '250' } });
    fireEvent.click(addButton);

    expect(screen.getByText(/total: ₹400\.00/i)).toBeInTheDocument();

    const deleteButtons = screen.getAllByRole('button', { name: /delete coffee/i });
    fireEvent.click(deleteButtons[0]);

    expect(screen.getByText(/total: ₹250\.00/i)).toBeInTheDocument();
  });
});
