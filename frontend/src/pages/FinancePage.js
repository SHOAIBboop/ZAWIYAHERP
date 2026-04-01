import React, { useState } from 'react';
import Modal from '../components/Modal';
import FinanceForm from '../components/FinanceForm';

const FinancePage = () => {
  const [transactions, setTransactions] = useState([
    { id: 1, description: 'Donation from Mr. Anderson', amount: 5000, type: 'income' },
    { id: 2, description: 'Teacher salaries', amount: -3000, type: 'expense' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const handleAddTransaction = () => {
    setSelectedTransaction(null);
    setIsModalOpen(true);
  };

  const handleEditTransaction = (transaction) => {
    setSelectedTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleDeleteTransaction = (transaction) => {
    setTransactions(transactions.filter((t) => t.id !== transaction.id));
  };

  const handleFormSubmit = (formData) => {
    if (selectedTransaction) {
      setTransactions(
        transactions.map((t) =>
          t.id === selectedTransaction.id ? { ...t, ...formData } : t
        )
      );
    } else {
      setTransactions([...transactions, { id: Date.now(), ...formData }]);
    }
    setIsModalOpen(false);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const totalBalance = transactions.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div>
      <h2>Finance Management</h2>
      <h3>Total Balance: {totalBalance}</h3>
      <button onClick={handleAddTransaction}>Add Transaction</button>
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>{transaction.description}</td>
              <td>{transaction.amount}</td>
              <td>{transaction.type}</td>
              <td>
                <button onClick={() => handleEditTransaction(transaction)}>Edit</button>
                <button onClick={() => handleDeleteTransaction(transaction)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isModalOpen && (
        <Modal title={selectedTransaction ? 'Edit Transaction' : 'Add Transaction'} onClose={handleModalClose}>
          <FinanceForm transaction={selectedTransaction} onSubmit={handleFormSubmit} onCancel={handleModalClose} />
        </Modal>
      )}
    </div>
  );
};

export default FinancePage;
