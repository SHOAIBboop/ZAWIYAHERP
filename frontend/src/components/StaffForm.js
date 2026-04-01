import React, { useState, useEffect } from 'react';

const StaffForm = ({ staff, onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
    if (staff) {
      setName(staff.name);
      setEmail(staff.email);
      setRole(staff.role);
    }
  }, [staff]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email, role });
    setName('');
    setEmail('');
    setRole('');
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
          Role:
          <select value={role} onChange={(e) => setRole(e.target.value)} required>
            <option value="">Select Role</option>
            <option value="Teacher">Teacher</option>
            <option value="Worker">Worker</option>
          </select>
        </label>
      </div>
      <div className="modal-footer">
        <button type="submit">{staff ? 'Update' : 'Add'}</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
};

export default StaffForm;
