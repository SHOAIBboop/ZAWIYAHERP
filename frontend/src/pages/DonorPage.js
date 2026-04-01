import React, { useState } from 'react';
import Modal from '../components/Modal';
import DonorForm from '../components/DonorForm';

const DonorPage = () => {
  const [donors, setDonors] = useState([
    { id: 1, name: 'Mr. Anderson', email: 'mr.anderson@example.com', amount: 5000 },
    { id: 2, name: 'Ms. Davis', email: 'ms.davis@example.com', amount: 10000 },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDonor, setSelectedDonor] = useState(null);

  const handleAddDonor = () => {
    setSelectedDonor(null);
    setIsModalOpen(true);
  };

  const handleEditDonor = (donor) => {
    setSelectedDonor(donor);
    setIsModalOpen(true);
  };

  const handleDeleteDonor = (donor) => {
    setDonors(donors.filter((d) => d.id !== donor.id));
  };

  const handleFormSubmit = (formData) => {
    if (selectedDonor) {
      setDonors(
        donors.map((d) =>
          d.id === selectedDonor.id ? { ...d, ...formData } : d
        )
      );
    } else {
      setDonors([...donors, { id: Date.now(), ...formData }]);
    }
    setIsModalOpen(false);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <h2>Donor Management</h2>
      <button onClick={handleAddDonor}>Add Donor</button>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {donors.map((donor) => (
            <tr key={donor.id}>
              <td>{donor.name}</td>
              <td>{donor.email}</td>
              <td>{donor.amount}</td>
              <td>
                <button onClick={() => handleEditDonor(donor)}>Edit</button>
                <button onClick={() => handleDeleteDonor(donor)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isModalOpen && (
        <Modal title={selectedDonor ? 'Edit Donor' : 'Add Donor'} onClose={handleModalClose}>
          <DonorForm donor={selectedDonor} onSubmit={handleFormSubmit} onCancel={handleModalClose} />
        </Modal>
      )}
    </div>
  );
};

export default DonorPage;
