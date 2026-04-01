import React, { useState } from 'react';
import Modal from '../components/Modal';
import StaffForm from '../components/StaffForm';

const StaffPage = () => {
  const [staff, setStaff] = useState([
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', role: 'Teacher' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', role: 'Worker' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);

  const handleAddStaff = () => {
    setSelectedStaff(null);
    setIsModalOpen(true);
  };

  const handleEditStaff = (staffMember) => {
    setSelectedStaff(staffMember);
    setIsModalOpen(true);
  };

  const handleDeleteStaff = (staffMember) => {
    setStaff(staff.filter((s) => s.id !== staffMember.id));
  };

  const handleFormSubmit = (formData) => {
    if (selectedStaff) {
      // Implement update functionality
      setStaff(
        staff.map((s) =>
          s.id === selectedStaff.id ? { ...s, ...formData } : s
        )
      );
    } else {
      // Implement add functionality
      setStaff([...staff, { id: Date.now(), ...formData }]);
    }
    setIsModalOpen(false);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <h2>Staff Management</h2>
      <button onClick={handleAddStaff}>Add Staff</button>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {staff.map((staffMember) => (
            <tr key={staffMember.id}>
              <td>{staffMember.name}</td>
              <td>{staffMember.email}</td>
              <td>{staffMember.role}</td>
              <td>
                <button onClick={() => handleEditStaff(staffMember)}>Edit</button>
                <button onClick={() => handleDeleteStaff(staffMember)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isModalOpen && (
        <Modal title={selectedStaff ? 'Edit Staff' : 'Add Staff'} onClose={handleModalClose}>
          <StaffForm staff={selectedStaff} onSubmit={handleFormSubmit} onCancel={handleModalClose} />
        </Modal>
      )}
    </div>
  );
};

export default StaffPage;
