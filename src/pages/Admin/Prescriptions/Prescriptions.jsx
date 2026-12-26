import { useState } from 'react';
import { FiPlus, FiSearch, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { initialPrescriptions, initialDoctors } from '../../../services/mockData.js';
// Later: import { prescriptionsApi } from '../../../services/api.js';
import Table from '../../../components/Table/Table.jsx';
import Button from '../../../components/Button/Button.jsx';
import Input from '../../../components/Input/Input.jsx';
import Modal from '../../../components/Modal/Modal.jsx';
import ConfirmDeleteModal from '../../../components/Modal/ConfirmDeleteModal.jsx';

const DOCTOR_NAMES = initialDoctors.map((d) => d.name);
const EMPTY_FORM = {
  patientName: '',
  doctorName: DOCTOR_NAMES[0],
  medicine: '',
  dosage: '',
  date: '2026-12-26',
  status: 'Active',
};

export default function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState(initialPrescriptions);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = prescriptions.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.patientName.toLowerCase().includes(q) ||
      p.doctorName.toLowerCase().includes(q) ||
      p.medicine.toLowerCase().includes(q)
    );
  });

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({ ...item });
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setPrescriptions((prev) => prev.map((p) => (p.id === editingId ? { ...p, ...form } : p)));
    } else {
      const nextId = `PRE-${501 + prescriptions.length + Math.floor(Math.random() * 90)}`;
      setPrescriptions((prev) => [{ ...form, id: nextId }, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    setPrescriptions((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="mono-num">{r.id}</span> },
    { key: 'patientName', label: 'Patient', render: (r) => <span className="table-primary-text">{r.patientName}</span> },
    { key: 'doctorName', label: 'Doctor' },
    { key: 'medicine', label: 'Medicine' },
    { key: 'dosage', label: 'Dosage' },
    { key: 'date', label: 'Date', render: (r) => <span className="mono-num">{r.date}</span> },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <span className={`status-text ${r.status === 'Active' ? 'status-info' : 'status-success'}`}>{r.status}</span>
      ),
    },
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
          <h1 className="page-title">Prescriptions</h1>
          <p className="page-subtitle">Create, update, and manage issued clinic prescriptions.</p>
        </div>
        <Button onClick={openAdd}><FiPlus /> Add Prescription</Button>
      </div>

      <div className="page-toolbar">
        <div className="search-field">
          <FiSearch className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Search patient, doctor, or medicine..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="record-count mono-num">{filtered.length} prescriptions</span>
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No prescriptions found." />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Prescription' : 'Add Prescription'}>
        <form className="modal-form" onSubmit={handleSubmit}>
          <Input label="Patient Name" name="patientName" value={form.patientName} onChange={handleChange} placeholder="Enter patient name" required />
          <Input label="Doctor" name="doctorName" type="select" value={form.doctorName} onChange={handleChange} options={DOCTOR_NAMES} />
          <Input label="Medicine" name="medicine" value={form.medicine} onChange={handleChange} placeholder="e.g. Amoxicillin 500mg" required />
          <Input label="Dosage Instructions" name="dosage" value={form.dosage} onChange={handleChange} placeholder="e.g. 1 tablet twice daily" required />
          <div className="form-grid">
            <Input label="Date" name="date" type="date" value={form.date} onChange={handleChange} required />
            <Input label="Status" name="status" type="select" value={form.status} onChange={handleChange} options={['Active', 'Completed']} />
          </div>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Add Prescription'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        itemName={deleteTarget ? `${deleteTarget.patientName}'s prescription` : ''}
      />
    </div>
  );
}
