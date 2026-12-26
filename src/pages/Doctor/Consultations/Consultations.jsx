import { useState } from 'react';
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';
import { initialConsultations, initialPatients } from '../../../services/mockData.js';
// Later: import { consultationsApi } from '../../../services/api.js';
import Table from '../../../components/Table/Table.jsx';
import Button from '../../../components/Button/Button.jsx';
import Input from '../../../components/Input/Input.jsx';
import Modal from '../../../components/Modal/Modal.jsx';
import ConfirmDeleteModal from '../../../components/Modal/ConfirmDeleteModal.jsx';

const EMPTY_FORM = {
  patientId: initialPatients[0].id,
  patientName: initialPatients[0].name,
  date: '2026-12-26',
  diagnosis: '',
  treatment: '',
  status: 'Completed',
};

export default function Consultations() {
  const [consultations, setConsultations] = useState(initialConsultations);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = consultations.filter((c) => {
    const q = search.toLowerCase();
    return c.patientName.toLowerCase().includes(q) || c.diagnosis.toLowerCase().includes(q);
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

  const openPatientDetails = (consultation) => {
    const match = initialPatients.find(
      (p) => p.id === consultation.patientId || p.name === consultation.patientName
    );
    setSelectedPatient(match || { id: consultation.patientId, name: consultation.patientName, notes: 'No extended profile found.' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'patientId') {
      const patient = initialPatients.find((p) => p.id === value);
      setForm((prev) => ({ ...prev, patientId: value, patientName: patient?.name || '' }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setConsultations((prev) => prev.map((c) => (c.id === editingId ? { ...c, ...form } : c)));
    } else {
      const nextId = `CON-${301 + consultations.length + Math.floor(Math.random() * 90)}`;
      setConsultations((prev) => [{ ...form, id: nextId }, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    setConsultations((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="mono-num">{r.id}</span> },
    { key: 'patientName', label: 'Patient', render: (r) => <span className="table-primary-text">{r.patientName}</span> },
    { key: 'date', label: 'Date', render: (r) => <span className="mono-num">{r.date}</span> },
    { key: 'diagnosis', label: 'Diagnosis' },
    { key: 'treatment', label: 'Treatment' },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <span className={`status-text ${r.status === 'Completed' ? 'status-success' : 'status-info'}`}>{r.status}</span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (r) => (
        <div className="row-actions">
          <Button variant="secondary" size="sm" onClick={() => openPatientDetails(r)}>
            <FiEye /> Patient details
          </Button>
          <Button variant="ghost" size="sm" onClick={() => openEdit(r)} aria-label="Edit consultation">
            <FiEdit2 /> Edit
          </Button>
          <Button variant="ghost-danger" size="sm" onClick={() => setDeleteTarget(r)} aria-label="Delete consultation">
            <FiTrash2 />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Consultations</h1>
          <p className="page-subtitle">Record diagnoses, update treatment plans, and view patient details.</p>
        </div>
        <Button onClick={openAdd}><FiPlus /> Add Consultation</Button>
      </div>

      <div className="page-toolbar">
        <div className="search-field">
          <FiSearch className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by patient or diagnosis..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="record-count mono-num">{filtered.length} consultations</span>
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No consultations recorded." />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Consultation' : 'Add Consultation'}>
        <form className="modal-form" onSubmit={handleSubmit}>
          <Input
            label="Patient"
            name="patientId"
            type="select"
            value={form.patientId}
            onChange={handleChange}
            options={initialPatients.map((p) => ({ value: p.id, label: `${p.name} (${p.id})` }))}
          />
          <div className="form-grid">
            <Input label="Date" name="date" type="date" value={form.date} onChange={handleChange} required />
            <Input label="Status" name="status" type="select" value={form.status} onChange={handleChange} options={['Completed', 'Follow-up']} />
          </div>
          <Input label="Diagnosis" name="diagnosis" value={form.diagnosis} onChange={handleChange} placeholder="Enter diagnosis" required />
          <Input label="Treatment" name="treatment" type="textarea" value={form.treatment} onChange={handleChange} placeholder="Prescribed treatment or advice" required />
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Add Consultation'}</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={Boolean(selectedPatient)} onClose={() => setSelectedPatient(null)} title="Patient Details">
        {selectedPatient && (
          <div className="detail-grid">
            <div className="detail-item"><span className="detail-label">Patient ID</span><span className="detail-value mono-num">{selectedPatient.id}</span></div>
            <div className="detail-item"><span className="detail-label">Full Name</span><span className="detail-value">{selectedPatient.name}</span></div>
            <div className="detail-item"><span className="detail-label">Age / Gender</span><span className="detail-value">{selectedPatient.age ?? '—'} · {selectedPatient.gender ?? '—'}</span></div>
            <div className="detail-item"><span className="detail-label">Blood Type</span><span className="detail-value">{selectedPatient.bloodType ?? '—'}</span></div>
            <div className="detail-item"><span className="detail-label">Phone</span><span className="detail-value mono-num">{selectedPatient.phone ?? '—'}</span></div>
            <div className="detail-item"><span className="detail-label">Allergies</span><span className="detail-value">{selectedPatient.allergies ?? 'None'}</span></div>
            <div className="detail-item full"><span className="detail-label">Clinical Notes</span><span className="detail-value">{selectedPatient.notes || 'No notes recorded.'}</span></div>
          </div>
        )}
      </Modal>

      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        itemName={deleteTarget ? `${deleteTarget.patientName}'s consultation` : ''}
      />
    </div>
  );
}
