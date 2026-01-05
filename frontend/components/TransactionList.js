const getCategoryIcon = (category) => {
  const icons = {
    'อาหาร': '',
    'การเดินทาง': '',
    'ช้อปปิ้ง': '',
    'บิล': '',
    'บันเทิง': '',
    'สุขภาพ': '',
    'เงินเดือน': '',
    'ฟรีแลนซ์': '',
    'ลงทุน': '',
    'ของขวัญ': '',
    'อื่นๆ': ''
  };
  return icons[category] || '';
};

export default function TransactionList({ transactions, onDeleteTransaction }) {
  if (transactions.length === 0) {
    return (
      <div className="bg-[#161b22] border-2 border-dashed border-[#30363d] rounded-lg p-12 text-center">
        <div className="mb-4">
          <svg className="w-16 h-16 mx-auto text-[#6e7681]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <p className="text-[#c9d1d9] text-lg font-medium mb-2">ยังไม่มีรายการ</p>
        <p className="text-[#8b949e] text-sm">เพิ่มรายการแรกของคุณด้านบนเพื่อเริ่มต้น!</p>
      </div>
    );
  }

  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#0d1117] border-b border-[#30363d]">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-[#8b949e] uppercase tracking-wider">
                รายการ
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-[#8b949e] uppercase tracking-wider">
                หมวดหมู่
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-[#8b949e] uppercase tracking-wider">
                วันที่
              </th>
              <th className="px-6 py-4 text-right text-xs font-bold text-[#8b949e] uppercase tracking-wider">
                จำนวนเงิน
              </th>
              <th className="px-6 py-4 text-center text-xs font-bold text-[#8b949e] uppercase tracking-wider">
                การดำเนินการ
              </th>
            </tr>
          </thead>
          <tbody className="bg-[#0d1117] divide-y divide-[#21262d]">
            {transactions.map((transaction, index) => (
              <tr
                key={transaction.id}
                className="hover:bg-[#161b22] transition-colors duration-150"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${transaction.type === 'Income'
                        ? 'bg-[#1c2128] border border-[#3fb950]/30'
                        : 'bg-[#1c2128] border border-[#f85149]/30'
                      }`}>
                      {transaction.type === 'Income' ? (
                        <svg className="w-5 h-5 text-[#3fb950]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-[#f85149]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#f0f6fc]">
                        {transaction.title}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-[#21262d] text-[#c9d1d9] border border-[#30363d]">
                    <span className="mr-1">{getCategoryIcon(transaction.category)}</span>
                    {transaction.category}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-[#8b949e]">
                    {new Date(transaction.date).toLocaleDateString('th-TH', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <span className={`text-base font-bold ${transaction.type === 'Income'
                      ? 'text-[#3fb950]'
                      : 'text-[#f85149]'
                    }`}>
                    {transaction.type === 'Income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <button
                    onClick={() => onDeleteTransaction(transaction.id)}
                    className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-[#f85149] bg-[#1c2128] border border-[#30363d] rounded-lg hover:bg-[#21262d] hover:border-[#f85149]/50 focus:outline-none focus:ring-2 focus:ring-[#f85149] focus:ring-offset-1 focus:ring-offset-[#0d1117] transition-colors duration-150"
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

