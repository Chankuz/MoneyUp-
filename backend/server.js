const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage
let transactions = [];
let nextId = 1;

// Helper function to calculate summary
function calculateSummary() {
    const income = transactions
        .filter(t => t.type === 'Income')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const expense = transactions
        .filter(t => t.type === 'Expense')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const balance = income - expense;

    return { income, expense, balance };
}

// GET /transactions - Get all transactions and summary
app.get('/transactions', (req, res) => {
    const summary = calculateSummary();
    res.json({
        transactions,
        summary
    });
});

// POST /transactions - Add a new transaction
app.post('/transactions', (req, res) => {
    const { title, amount, type, category, date } = req.body;

    // Validation
    if (!title || !amount || !type || !category || !date) {
        return res.status(400).json({
            error: 'All fields are required: title, amount, type, category, date'
        });
    }

    if (type !== 'Income' && type !== 'Expense') {
        return res.status(400).json({
            error: 'Type must be either "Income" or "Expense"'
        });
    }

    if (isNaN(amount) || parseFloat(amount) <= 0) {
        return res.status(400).json({
            error: 'Amount must be a positive number'
        });
    }

    const transaction = {
        id: nextId++,
        title,
        amount: parseFloat(amount),
        type,
        category,
        date
    };

    transactions.push(transaction);

    const summary = calculateSummary();

    res.status(201).json({
        transaction,
        summary
    });
});

// DELETE /transactions/:id - Delete a transaction
app.delete('/transactions/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = transactions.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Transaction not found' });
    }

    transactions.splice(index, 1);

    const summary = calculateSummary();

    res.json({
        message: 'Transaction deleted successfully',
        summary
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

