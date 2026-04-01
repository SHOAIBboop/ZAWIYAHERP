import React, { useState, useEffect } from 'react';

const StudentForm = ({ student, onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [studentClass, setStudentClass] = useState('');

  useEffect(() => {
    if (student) {
      setName(student.name);
      setEmail(student.email);
      setStudentClass(student.class);
    }
  }, [student]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email, class: studentClass });
    setName('');
    setEmail('');
    setStudentClass('');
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
          Class:
          <input type="text" value={studentClass} onChange={(e) => setStudentClass(e.target.value)} required />
        </label>
      </div>
      <div className="modal-footer">
        <button type="submit">{student ? 'Update' : 'Add'}</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
};

export default StudentForm;
