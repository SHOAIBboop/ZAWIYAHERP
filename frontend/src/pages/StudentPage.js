import React, { useState } from 'react';
import Modal from '../components/Modal';
import StudentForm from '../components/StudentForm';

const StudentPage = () => {
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Johnson', email: 'alice.j@example.com', class: 'Grade 5' },
    { id: 2, name: 'Bob Williams', email: 'bob.w@example.com', class: 'Grade 6' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleAddStudent = () => {
    setSelectedStudent(null);
    setIsModalOpen(true);
  };

  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleDeleteStudent = (student) => {
    setStudents(students.filter((s) => s.id !== student.id));
  };

  const handleFormSubmit = (formData) => {
    if (selectedStudent) {
      setStudents(
        students.map((s) =>
          s.id === selectedStudent.id ? { ...s, ...formData } : s
        )
      );
    } else {
      setStudents([...students, { id: Date.now(), ...formData }]);
    }
    setIsModalOpen(false);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <h2>Student Management</h2>
      <button onClick={handleAddStudent}>Add Student</button>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Class</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.class}</td>
              <td>
                <button onClick={() => handleEditStudent(student)}>Edit</button>
                <button onClick={() => handleDeleteStudent(student)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isModalOpen && (
        <Modal title={selectedStudent ? 'Edit Student' : 'Add Student'} onClose={handleModalClose}>
          <StudentForm student={selectedStudent} onSubmit={handleFormSubmit} onCancel={handleModalClose} />
        </Modal>
      )}
    </div>
  );
};

export default StudentPage;
