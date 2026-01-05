import { useState } from 'react';

const categories = {
  Income: ['เงินเดือน', 'ฟรีแลนซ์', 'ลงทุน', 'ของขวัญ', 'อื่นๆ'],
  Expense: ['อาหาร', 'การเดินทาง', 'ช้อปปิ้ง', 'บิล', 'บันเทิง', 'สุขภาพ', 'อื่นๆ']
};

export default function TransactionForm({ onAddTransaction }) {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'Expense',
    category: '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // Reset category when type changes
      ...(name === 'type' && { category: '' })
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.amount || !formData.category || !formData.date) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }

    onAddTransaction(formData);

    // Reset form
    setFormData({
      title: '',
      amount: '',
      type: 'Expense',
      category: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
      <div className="flex items-center mb-6">
        <div className="bg-[#1c2128] border border-[#30363d] p-2 rounded-lg mr-3">
          <svg className="w-6 h-6 text-[#8b949e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-[#f0f6fc]">เพิ่มรายการ</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-[#c9d1d9] mb-1">
            ชื่อรายการ
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-[#0d1117] border border-[#30363d] rounded-lg text-[#f0f6fc] placeholder-[#6e7681] focus:outline-none focus:ring-2 focus:ring-[#1f6feb] focus:border-[#1f6feb]"
            placeholder="กรอกชื่อรายการ"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#c9d1d9] mb-1">
            จำนวนเงิน
          </label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            step="0.01"
            min="0"
            className="w-full px-4 py-2 bg-[#0d1117] border border-[#30363d] rounded-lg text-[#f0f6fc] placeholder-[#6e7681] focus:outline-none focus:ring-2 focus:ring-[#1f6feb] focus:border-[#1f6feb]"
            placeholder="0.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#c9d1d9] mb-2">
            ประเภท
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className={`flex items-center justify-center p-4 border rounded-lg cursor-pointer transition-all duration-200 ${formData.type === 'Income'
              ? 'border-[#3fb950] bg-[#1c2128]'
              : 'border-[#30363d] bg-[#0d1117] hover:border-[#484f58]'
              }`}>
              <input
                type="radio"
                name="type"
                value="Income"
                checked={formData.type === 'Income'}
                onChange={handleChange}
                className="sr-only"
              />
              <span className={`font-semibold ${formData.type === 'Income' ? 'text-[#3fb950]' : 'text-[#8b949e]'}`}>รายรับ</span>
            </label>
            <label className={`flex items-center justify-center p-4 border rounded-lg cursor-pointer transition-all duration-200 ${formData.type === 'Expense'
              ? 'border-[#f85149] bg-[#1c2128]'
              : 'border-[#30363d] bg-[#0d1117] hover:border-[#484f58]'
              }`}>
              <input
                type="radio"
                name="type"
                value="Expense"
                checked={formData.type === 'Expense'}
                onChange={handleChange}
                className="sr-only"
              />
              <span className={`font-semibold ${formData.type === 'Expense' ? 'text-[#f85149]' : 'text-[#8b949e]'}`}>รายจ่าย</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#c9d1d9] mb-1">
            หมวดหมู่
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-[#0d1117] border border-[#30363d] rounded-lg text-[#f0f6fc] focus:outline-none focus:ring-2 focus:ring-[#1f6feb] focus:border-[#1f6feb]"
          >
            <option value="">เลือกหมวดหมู่</option>
            {categories[formData.type].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#c9d1d9] mb-1">
            วันที่
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-[#0d1117] border border-[#30363d] rounded-lg text-[#f0f6fc] focus:outline-none focus:ring-2 focus:ring-[#1f6feb] focus:border-[#1f6feb]"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#238636] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#2ea043] focus:outline-none focus:ring-2 focus:ring-[#238636] focus:ring-offset-2 focus:ring-offset-[#0d1117] transition-all duration-200 flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          เพิ่มรายการ
        </button>
      </form>
    </div>
  );
}

