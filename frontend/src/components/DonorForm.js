import React, { useState, useEffect } from 'react';

const DonorForm = ({ donor, onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    if (donor) {
      setName(donor.name);
      setEmail(donor.email);
      setAmount(donor.amount);
    }
  }, [donor]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email, amount: parseFloat(amount) });
    setName('');
    setEmail('');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="modal-body">
        <label>
          Name:
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Email:
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Amount:
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        </label>
      </div>
      <div className="modal-footer">
        <button type="submit">{donor ? 'Update' : 'Add'}</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
};

export default DonorForm;
