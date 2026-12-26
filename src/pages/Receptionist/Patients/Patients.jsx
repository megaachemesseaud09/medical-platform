import { useState } from 'react';
import { FiPlus, FiSearch, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { initialPatients } from '../../../services/mockData.js';
// Later: import { patientsApi } from '../../../services/api.js';
import Table from '../../../components/Table/Table.jsx';
import Button from '../../../components/Button/Button.jsx';
import Input from '../../../components/Input/Input.jsx';
import Modal from '../../../components/Modal/Modal.jsx';
import ConfirmDeleteModal from '../../../components/Modal/ConfirmDeleteModal.jsx';

const EMPTY_FORM = {
  name: '',
  age: '',
  gender: 'Female',
  phone: '',
  bloodType: 'O+',
  allergies: 'None',
};

export default function Patients() {
  // Replace initialPatients with an Axios call inside useEffect when backend is ready
  const [patients, setPatients] = useState(initialPatients);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = patients.filter((p) => {
    const q = search.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.phone.includes(q);
  });

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEdit = (patient) => {
    setEditingId(patient.id);
    setForm({ ...patient });
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setPatients((prev) => prev.map((p) => (p.id === editingId ? { ...p, ...form, age: Number(form.age) } : p)));
    } else {
      const nextId = `PAT-${101 + patients.length + Math.floor(Math.random() * 90)}`;
      setPatients((prev) => [{ ...form, id: nextId, age: Number(form.age), lastVisit: '2026-12-26', notes: '' }, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    setPatients((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="mono-num">{r.id}</span> },
    { key: 'name', label: 'Full Name', render: (r) => <span className="table-primary-text">{r.name}</span> },
    { key: 'age', label: 'Age', render: (r) => <span className="mono-num">{r.age}</span> },
    { key: 'gender', label: 'Gender' },
    { key: 'phone', label: 'Phone', render: (r) => <span className="mono-num">{r.phone}</span> },
    { key: 'bloodType', label: 'Blood Type' },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (r) => (
        <div className="row-actions">
          <Button variant="ghost" size="sm" onClick={() => openEdit(r)} aria-label={`Edit ${r.name}`}>
            <FiEdit2 /> Edit
          </Button>
          <Button variant="ghost-danger" size="sm" onClick={() => setDeleteTarget(r)} aria-label={`Delete ${r.name}`}>
            <FiTrash2 /> Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Patients</h1>
          <p className="page-subtitle">Add, search, update, or remove patient records.</p>
        </div>
        <Button onClick={openAdd}><FiPlus /> Add Patient</Button>
      </div>

      <div className="page-toolbar">
        <div className="search-field">
          <FiSearch className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, ID, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="record-count mono-num">{filtered.length} patients</span>
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No patients match your search." />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Patient' : 'Add Patient'}>
        <form className="modal-form" onSubmit={handleSubmit}>
          <Input label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Amira Benali" required />
          <div className="form-grid">
            <Input label="Age" name="age" type="number" min="0" max="120" value={form.age} onChange={handleChange} required />
            <Input label="Gender" name="gender" type="select" value={form.gender} onChange={handleChange} options={['Female', 'Male']} />
          </div>
          <div className="form-grid">
            <Input label="Phone Number" name="phone" value={form.phone} onChange={handleChange} placeholder="0550 000 000" required />
            <Input label="Blood Type" name="bloodType" type="select" value={form.bloodType} onChange={handleChange} options={['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']} />
          </div>
          <Input label="Allergies" name="allergies" value={form.allergies} onChange={handleChange} placeholder="None or list allergies" />
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Add Patient'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        itemName={deleteTarget?.name}
      />
    </div>
  );
}
