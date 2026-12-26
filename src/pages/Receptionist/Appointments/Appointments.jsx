import { useState } from 'react';
import { FiPlus, FiSearch, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { initialAppointments, initialDoctors } from '../../../services/mockData.js';
// Later: import { appointmentsApi } from '../../../services/api.js';
import Table from '../../../components/Table/Table.jsx';
import Button from '../../../components/Button/Button.jsx';
import Input from '../../../components/Input/Input.jsx';
import Modal from '../../../components/Modal/Modal.jsx';
import ConfirmDeleteModal from '../../../components/Modal/ConfirmDeleteModal.jsx';

const STATUS_OPTIONS = ['Scheduled', 'Completed', 'Cancelled'];
const DOCTOR_NAMES = initialDoctors.map((d) => d.name);
const EMPTY_FORM = {
  patientName: '',
  doctorName: DOCTOR_NAMES[0],
  date: '2026-12-27',
  time: '09:00',
  reason: '',
  status: 'Scheduled',
};

export default function Appointments() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = appointments.filter((a) => {
    const q = search.toLowerCase();
    const matchesSearch =
      a.patientName.toLowerCase().includes(q) ||
      a.doctorName.toLowerCase().includes(q) ||
      a.reason.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEdit = (appt) => {
    setEditingId(appt.id);
    setForm({ ...appt });
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setAppointments((prev) => prev.map((a) => (a.id === editingId ? { ...a, ...form } : a)));
    } else {
      const nextId = `APT-${201 + appointments.length + Math.floor(Math.random() * 90)}`;
      setAppointments((prev) => [{ ...form, id: nextId }, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    setAppointments((prev) => prev.filter((a) => a.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="mono-num">{r.id}</span> },
    { key: 'patientName', label: 'Patient', render: (r) => <span className="table-primary-text">{r.patientName}</span> },
    { key: 'doctorName', label: 'Doctor' },
    { key: 'date', label: 'Date & Time', render: (r) => <span className="mono-num">{r.date} · {r.time}</span> },
    { key: 'reason', label: 'Reason' },
    {
      key: 'status',
      label: 'Status',
      render: (r) => {
        const tone = r.status === 'Completed' ? 'status-success' : r.status === 'Cancelled' ? 'status-danger' : 'status-info';
        return <span className={`status-text ${tone}`}>{r.status}</span>;
      },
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
          <h1 className="page-title">Appointments</h1>
          <p className="page-subtitle">Schedule, filter, edit, and cancel patient appointments.</p>
        </div>
        <Button onClick={openAdd}><FiPlus /> Add Appointment</Button>
      </div>

      <div className="page-toolbar">
        <div className="search-field">
          <FiSearch className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Search patient, doctor, or reason..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-tabs" role="tablist" aria-label="Filter appointments by status">
          {['All', ...STATUS_OPTIONS].map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab}
              className={`filter-tab ${statusFilter === tab ? 'active' : ''}`}
              onClick={() => setStatusFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No appointments found." />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Appointment' : 'Add Appointment'}>
        <form className="modal-form" onSubmit={handleSubmit}>
          <Input label="Patient Name" name="patientName" value={form.patientName} onChange={handleChange} placeholder="Enter patient name" required />
          <Input label="Doctor" name="doctorName" type="select" value={form.doctorName} onChange={handleChange} options={DOCTOR_NAMES} />
          <div className="form-grid">
            <Input label="Date" name="date" type="date" value={form.date} onChange={handleChange} required />
            <Input label="Time" name="time" type="time" value={form.time} onChange={handleChange} required />
          </div>
          <Input label="Reason" name="reason" value={form.reason} onChange={handleChange} placeholder="e.g. Routine check-up" required />
          <Input label="Status" name="status" type="select" value={form.status} onChange={handleChange} options={STATUS_OPTIONS} />
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Add Appointment'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        itemName={deleteTarget ? `${deleteTarget.patientName}'s appointment` : ''}
      />
    </div>
  );
}
