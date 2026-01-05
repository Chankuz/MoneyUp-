export default function SummaryCard({ summary, loading, transactions = [] }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 animate-pulse">
            <div className="h-4 bg-[#21262d] rounded w-24 mb-3"></div>
            <div className="h-8 bg-[#21262d] rounded w-32"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {/* Main Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Income Card */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 hover:border-[#3fb950]/30 transition-all duration-300">
          <div className="mb-3">
            <h3 className="text-sm font-semibold text-[#8b949e] uppercase tracking-wide">รายรับรวม</h3>
          </div>
          <p className="text-3xl font-bold text-[#3fb950] mb-2">
            ${summary.income.toFixed(2)}
          </p>
          <div className="flex items-center text-xs text-[#8b949e]">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            {transactions.filter(t => t.type === 'Income').length} รายการ
          </div>
        </div>

        {/* Expense Card */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 hover:border-[#f85149]/30 transition-all duration-300">
          <div className="mb-3">
            <h3 className="text-sm font-semibold text-[#8b949e] uppercase tracking-wide">รายจ่ายรวม</h3>
          </div>
          <p className="text-3xl font-bold text-[#f85149] mb-2">
            ${summary.expense.toFixed(2)}
          </p>
          <div className="flex items-center text-xs text-[#8b949e]">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            {transactions.filter(t => t.type === 'Expense').length} รายการ
          </div>
        </div>

        {/* Balance Card */}
        <div className={`bg-[#161b22] border border-[#30363d] rounded-lg p-6 hover:border-[${summary.balance >= 0 ? '#3fb950' : '#f85149'}]/30 transition-all duration-300`}>
          <div className="mb-3">
            <h3 className="text-sm font-semibold text-[#8b949e] uppercase tracking-wide">ยอดคงเหลือ</h3>
          </div>
          <p className={`text-3xl font-bold ${summary.balance >= 0 ? 'text-[#3fb950]' : 'text-[#f85149]'} mb-2`}>
            ${summary.balance.toFixed(2)}
          </p>
          <div className="flex items-center text-xs text-[#8b949e]">
            {summary.balance >= 0 ? (
              <>
                <svg className="w-4 h-4 mr-1 text-[#3fb950]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                ยอดบวก
              </>
            ) : (
              <>
                <svg className="w-4 h-4 mr-1 text-[#f85149]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                ยอดลบ
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

