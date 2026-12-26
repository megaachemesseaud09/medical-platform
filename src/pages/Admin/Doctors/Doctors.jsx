import { useState } from 'react';
import { FiPlus, FiSearch, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { initialDoctors } from '../../../services/mockData.js';
// Later: import { doctorsApi } from '../../../services/api.js';
import Table from '../../../components/Table/Table.jsx';
import Button from '../../../components/Button/Button.jsx';
import Input from '../../../components/Input/Input.jsx';
import Modal from '../../../components/Modal/Modal.jsx';
import ConfirmDeleteModal from '../../../components/Modal/ConfirmDeleteModal.jsx';

const EMPTY_FORM = {
  name: '',
  specialty: '',
  phone: '',
  email: '',
  availability: 'Sun - Thu',
};

export default function Doctors() {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = doctors.filter((d) => {
    const q = search.toLowerCase();
    return d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q);
  });

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEdit = (doctor) => {
    setEditingId(doctor.id);
    setForm({ ...doctor });
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setDoctors((prev) => prev.map((d) => (d.id === editingId ? { ...d, ...form } : d)));
    } else {
      const nextId = `DOC-${String(doctors.length + 1).padStart(2, '0')}`;
      setDoctors((prev) => [{ ...form, id: nextId }, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    setDoctors((prev) => prev.filter((d) => d.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="mono-num">{r.id}</span> },
    { key: 'name', label: 'Doctor Name', render: (r) => <span className="table-primary-text">{r.name}</span> },
    { key: 'specialty', label: 'Specialty' },
    { key: 'phone', label: 'Phone', render: (r) => <span className="mono-num">{r.phone}</span> },
    { key: 'email', label: 'Email' },
    { key: 'availability', label: 'Availability' },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (r) => (
        <div className="row-actions">
          <Button variant="ghost" size="sm" onClick={() => openEdit(r)}><FiEdit2 /> Edit</Button>
          <Button variant="ghost-danger" size="sm" onClick={() => setDeleteTarget(r)}><FiTrash2 /> Delete</Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Doctors</h1>
          <p className="page-subtitle">Manage clinic doctors, specialties, and weekly availability.</p>
        </div>
        <Button onClick={openAdd}><FiPlus /> Add Doctor</Button>
      </div>

      <div className="page-toolbar">
        <div className="search-field">
          <FiSearch className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by doctor name or specialty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="record-count mono-num">{filtered.length} doctors</span>
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No doctors found." />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Doctor' : 'Add Doctor'}>
        <form className="modal-form" onSubmit={handleSubmit}>
          <Input label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Dr. Nadia Cherif" required />
          <div className="form-grid">
            <Input label="Specialty" name="specialty" value={form.specialty} onChange={handleChange} placeholder="e.g. Cardiology" required />
            <Input label="Availability" name="availability" value={form.availability} onChange={handleChange} placeholder="Sun - Thu" required />
          </div>
          <div className="form-grid">
            <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} placeholder="0550 000 000" required />
            <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="name@clinic.local" required />
          </div>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Add Doctor'}</Button>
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
