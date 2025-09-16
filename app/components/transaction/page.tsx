import { useState } from 'react';

export default function TransactionForm({ users }) {
  const [senderEmail, setSenderEmail] = useState('');
  const [receiverEmail, setReceiverEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const handleTransaction = async (e) => {
    e.preventDefault();
    if (!senderEmail || !receiverEmail || !amount || senderEmail === receiverEmail) {
      setMessage('Please fill all fields correctly.');
      return;
    }

    const sender = users.find((user) => user.email === senderEmail);
    const receiver = users.find((user) => user.email === receiverEmail);

    if (!sender || !receiver) {
      setMessage('Sender or receiver not found.');
      return;
    }

    if (sender.money < amount) {
      setMessage('Insufficient funds.');
      return;
    }

    try {
      const response = await fetch('/api/transaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ senderEmail, receiverEmail, amount: parseFloat(amount) }),
      });

      const result = await response.json();
      if (result.success) {
        setMessage('Transaction successful!');
        // Optionally refresh user list or update UI
      } else {
        setMessage('Transaction failed: ' + result.error);
      }
    } catch (error) {
      setMessage('An error occurred.');
    }

    setSenderEmail('');
    setReceiverEmail('');
    setAmount('');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <form onSubmit={handleTransaction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Sender Email</label>
          <select
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            required
          >
            <option value="">Select Sender</option>
            {users.map((user) => (
              <option key={user.email} value={user.email}>
                {user.email} (Balance: ${user.money})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Receiver Email</label>
          <select
            value={receiverEmail}
            onChange={(e) => setReceiverEmail(e.target.value)}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            required
          >
            <option value="">Select Receiver</option>
            {users.map((user) => (
              <option key={user.email} value={user.email}>
                {user.email}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            min="0"
            step="0.01"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
        >
          Transfer Money
        </button>
        {message && <p className="mt-2 text-center text-sm text-red-600">{message}</p>}
      </form>
    </div>
  );
}