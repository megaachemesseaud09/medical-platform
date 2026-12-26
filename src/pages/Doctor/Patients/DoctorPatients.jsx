import { useState } from 'react';
import { FiSearch, FiEye } from 'react-icons/fi';
import { initialPatients } from '../../../services/mockData.js';
// Later: import { patientsApi } from '../../../services/api.js';
import Table from '../../../components/Table/Table.jsx';
import Button from '../../../components/Button/Button.jsx';
import Modal from '../../../components/Modal/Modal.jsx';

export default function DoctorPatients() {
  const [patients] = useState(initialPatients);
  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);

  const filtered = patients.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.bloodType.toLowerCase().includes(q)
    );
  });

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="mono-num">{r.id}</span> },
    { key: 'name', label: 'Patient Name', render: (r) => <span className="table-primary-text">{r.name}</span> },
    { key: 'age', label: 'Age', render: (r) => <span className="mono-num">{r.age}</span> },
    { key: 'bloodType', label: 'Blood Type' },
    { key: 'allergies', label: 'Allergies' },
    { key: 'lastVisit', label: 'Last Visit', render: (r) => <span className="mono-num">{r.lastVisit}</span> },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      render: (r) => (
        <Button variant="secondary" size="sm" onClick={() => setSelectedPatient(r)}>
          <FiEye /> Details
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Patients</h1>
          <p className="page-subtitle">Browse patient medical profiles, allergies, and visit history.</p>
        </div>
      </div>

      <div className="page-toolbar">
        <div className="search-field">
          <FiSearch className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, ID, or blood type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="record-count mono-num">{filtered.length} patients</span>
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No patients found." />

      <Modal
        isOpen={Boolean(selectedPatient)}
        onClose={() => setSelectedPatient(null)}
        title="Patient Medical Profile"
      >
        {selectedPatient && (
          <div className="detail-grid">
            <div className="detail-item"><span className="detail-label">Patient ID</span><span className="detail-value mono-num">{selectedPatient.id}</span></div>
            <div className="detail-item"><span className="detail-label">Full Name</span><span className="detail-value">{selectedPatient.name}</span></div>
            <div className="detail-item"><span className="detail-label">Age / Gender</span><span className="detail-value">{selectedPatient.age} · {selectedPatient.gender}</span></div>
            <div className="detail-item"><span className="detail-label">Blood Type</span><span className="detail-value">{selectedPatient.bloodType}</span></div>
            <div className="detail-item"><span className="detail-label">Phone</span><span className="detail-value mono-num">{selectedPatient.phone}</span></div>
            <div className="detail-item"><span className="detail-label">Allergies</span><span className="detail-value">{selectedPatient.allergies}</span></div>
            <div className="detail-item"><span className="detail-label">Last Visit</span><span className="detail-value mono-num">{selectedPatient.lastVisit}</span></div>
            <div className="detail-item full"><span className="detail-label">Medical Notes</span><span className="detail-value">{selectedPatient.notes || 'No notes recorded.'}</span></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
