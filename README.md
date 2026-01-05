# MoneyUp+ - In-Memory Expense Tracker

A full-stack expense tracking web application built with Next.js and Express. All data is stored in-memory and resets when the server restarts.

## Tech Stack

- **Frontend**: Next.js (React with JSX)
- **Styling**: TailwindCSS
- **Backend**: Node.js + Express
- **Storage**: In-memory (no database)

## Project Structure

```
MoneyUp+/
├── backend/
│   ├── server.js          # Express server with API routes
│   └── package.json
└── frontend/
    ├── components/
    │   ├── TransactionForm.js
    │   ├── TransactionList.js
    │   └── SummaryCard.js
    ├── pages/
    │   ├── _app.js
    │   └── index.js
    ├── styles/
    │   └── globals.css
    └── package.json
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend server will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### GET /transactions

Get all transactions and summary data.

**Response:**
```json
{
  "transactions": [
    {
      "id": 1,
      "title": "Grocery Shopping",
      "amount": 45.50,
      "type": "Expense",
      "category": "Food",
      "date": "2024-01-15"
    }
  ],
  "summary": {
    "income": 2000.00,
    "expense": 450.50,
    "balance": 1549.50
  }
}
```

### POST /transactions

Add a new transaction.

**Request Body:**
```json
{
  "title": "Salary",
  "amount": 2000,
  "type": "Income",
  "category": "Salary",
  "date": "2024-01-15"
}
```

**Response:**
```json
{
  "transaction": {
    "id": 1,
    "title": "Salary",
    "amount": 2000,
    "type": "Income",
    "category": "Salary",
    "date": "2024-01-15"
  },
  "summary": {
    "income": 2000.00,
    "expense": 0.00,
    "balance": 2000.00
  }
}
```

### DELETE /transactions/:id

Delete a transaction by ID.

**Response:**
```json
{
  "message": "Transaction deleted successfully",
  "summary": {
    "income": 0.00,
    "expense": 0.00,
    "balance": 0.00
  }
}
```

## Features

- ✅ Add income and expense transactions
- ✅ View all transactions in a table
- ✅ Delete transactions
- ✅ Real-time summary calculations (Total Income, Total Expense, Balance)
- ✅ Category-based organization
- ✅ Responsive design (mobile-first)
- ✅ Clean white-blue minimal UI theme

## Design Theme

The application uses a **White-Blue Minimal UI**:
- White background
- Soft blue (blue-500) as primary color
- Light gray for secondary elements
- Clean spacing and typography
- No heavy shadows or gradients
- Fully responsive design

