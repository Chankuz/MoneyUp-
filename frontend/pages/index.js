import { useState, useEffect } from 'react';
import Snowfall from 'react-snowfall';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import SummaryCard from '../components/SummaryCard';

const API_URL = 'http://localhost:3001';

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}/transactions`);
      if (!response.ok) {
        throw new Error('ไม่สามารถโหลดรายการได้');
      }
      const data = await response.json();
      setTransactions(data.transactions);
      setSummary(data.summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAddTransaction = async (transactionData) => {
    try {
      setError(null);
      const response = await fetch(`${API_URL}/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transactionData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'ไม่สามารถเพิ่มรายการได้');
      }

      const data = await response.json();
      setTransactions([data.transaction, ...transactions]);
      setSummary(data.summary);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteTransaction = async (id) => {
    try {
      setError(null);
      const response = await fetch(`${API_URL}/transactions/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('ไม่สามารถลบรายการได้');
      }

      const data = await response.json();
      setTransactions(transactions.filter(t => t.id !== id));
      setSummary(data.summary);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1117] relative overflow-hidden">
      {/* Snowfall Effect */}
      <Snowfall
        color="#ffffff"
        snowflakeCount={100}
        style={{
          position: 'fixed',
          width: '100%',
          height: '100%',
          zIndex: 1,
        }}
      />

      <div className="relative z-10">
        {/* Hero Header */}
        <div className="bg-[#161b22] border-b border-[#30363d]">
          <div className="container mx-auto px-4 py-6 max-w-6xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-[#f0f6fc] mb-2">
                  MoneyUp+
                </h1>
                <p className="text-[#8b949e]">แบบฟอร์มบันทึกรายรับและรายจ่าย</p>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {error && (
            <div className="mb-6 p-4 bg-[#1c2128] border-l-4 border-[#da3633] text-[#f85149] rounded-lg border border-[#30363d] animate-fade-in">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            </div>
          )}

          {/* Summary Cards Section */}
          <div className="mb-8">
            <SummaryCard summary={summary} loading={loading} transactions={transactions} />
          </div>

          <div className="mb-8">
            <TransactionForm onAddTransaction={handleAddTransaction} />
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-[#f0f6fc] flex items-center">
                <svg className="w-6 h-6 mr-2 text-[#8b949e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                รายการล่าสุด
              </h2>
              {transactions.length > 0 && (
                <span className="text-sm text-[#8b949e] bg-[#161b22] border border-[#30363d] px-3 py-1 rounded-full">
                  {transactions.length} รายการ
                </span>
              )}
            </div>
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#8b949e]"></div>
                <p className="mt-4 text-[#8b949e]">กำลังโหลดรายการ...</p>
              </div>
            ) : (
              <TransactionList
                transactions={transactions}
                onDeleteTransaction={handleDeleteTransaction}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

