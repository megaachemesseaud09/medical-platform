import { useState } from 'react';
import { FiPlus, FiSearch, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { initialMedicines } from '../../../services/mockData.js';
// Later: import { medicinesApi } from '../../../services/api.js';
import Table from '../../../components/Table/Table.jsx';
import Button from '../../../components/Button/Button.jsx';
import Input from '../../../components/Input/Input.jsx';
import Modal from '../../../components/Modal/Modal.jsx';
import ConfirmDeleteModal from '../../../components/Modal/ConfirmDeleteModal.jsx';

const EMPTY_FORM = {
  name: '',
  category: '',
  dosage: '',
  stock: '',
  expiryDate: '2027-12-31',
};

export default function Medicines() {
  const [medicines, setMedicines] = useState(initialMedicines);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = medicines.filter((m) => {
    const q = search.toLowerCase();
    return m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q);
  });

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEdit = (med) => {
    setEditingId(med.id);
    setForm({ ...med });
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericStock = Number(form.stock);
    if (editingId) {
      setMedicines((prev) => prev.map((m) => (m.id === editingId ? { ...m, ...form, stock: numericStock } : m)));
    } else {
      const nextId = `MED-${401 + medicines.length + Math.floor(Math.random() * 90)}`;
      setMedicines((prev) => [{ ...form, id: nextId, stock: numericStock }, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    setMedicines((prev) => prev.filter((m) => m.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="mono-num">{r.id}</span> },
    { key: 'name', label: 'Medicine', render: (r) => <span className="table-primary-text">{r.name}</span> },
    { key: 'category', label: 'Category' },
    { key: 'dosage', label: 'Dosage' },
    { key: 'stock', label: 'Quantity', align: 'right', render: (r) => <span className="mono-num">{r.stock}</span> },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <span className={`status-text ${r.stock < 30 ? 'status-warning' : 'status-success'}`}>
          {r.stock < 30 ? 'Low Stock' : 'In Stock'}
        </span>
      ),
    },
    { key: 'expiryDate', label: 'Expiry', render: (r) => <span className="mono-num">{r.expiryDate}</span> },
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
          <h1 className="page-title">Medicines</h1>
          <p className="page-subtitle">Track pharmacy inventory, stock levels, and expiry dates.</p>
        </div>
        <Button onClick={openAdd}><FiPlus /> Add Medicine</Button>
      </div>

      <div className="page-toolbar">
        <div className="search-field">
          <FiSearch className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by medicine name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="record-count mono-num">{filtered.length} medicines</span>
      </div>

      <Table columns={columns} data={filtered} emptyMessage="No medicines found." />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Medicine' : 'Add Medicine'}>
        <form className="modal-form" onSubmit={handleSubmit}>
          <Input label="Medicine Name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Amoxicillin" required />
          <div className="form-grid">
            <Input label="Category" name="category" value={form.category} onChange={handleChange} placeholder="e.g. Antibiotic" required />
            <Input label="Dosage" name="dosage" value={form.dosage} onChange={handleChange} placeholder="500mg Tablets" required />
          </div>
          <div className="form-grid">
            <Input label="Stock Quantity" name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required />
            <Input label="Expiry Date" name="expiryDate" type="date" value={form.expiryDate} onChange={handleChange} required />
          </div>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? 'Save Changes' : 'Add Medicine'}</Button>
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
