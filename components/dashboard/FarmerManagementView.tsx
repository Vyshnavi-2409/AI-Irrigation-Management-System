'use client';

import React, { useState, useMemo } from 'react';
import {
  Users,
  Plus,
  Search,
  Filter,
  Download,
  FileSpreadsheet,
  FileText,
  Eye,
  Edit,
  Trash2,
  X,
  CheckCircle,
  AlertCircle,
  Clock,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  MapPin,
  Phone,
  Layers,
  Droplet,
} from 'lucide-react';
import { Farmer } from '@/lib/types';

interface FarmerManagementViewProps {
  farmers: Farmer[];
  onAddFarmer: (farmer: Farmer) => void;
  onEditFarmer: (farmer: Farmer) => void;
  onDeleteFarmer: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const FarmerManagementView: React.FC<FarmerManagementViewProps> = ({
  farmers,
  onAddFarmer,
  onEditFarmer,
  onDeleteFarmer,
  searchQuery,
  setSearchQuery,
}) => {
  // Filters state
  const [selectedVillage, setSelectedVillage] = useState<string>('All');
  const [selectedCrop, setSelectedCrop] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 5;

  // Modals state
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [showViewModal, setShowViewModal] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);

  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null);

  // Form State
  const [formData, setFormData] = useState<Omit<Farmer, 'id' | 'lastIrrigated'>>({
    name: '',
    village: 'Green Valley (Kheda)',
    contact: '+91 ',
    farmSize: 10,
    cropType: 'Wheat (HD-2967)',
    soilType: 'Alluvial Loam',
    irrigationStatus: 'Active',
    waterRequirement: 4500,
  });

  // Extract unique filter options
  const villageOptions = useMemo(
    () => ['All', ...Array.from(new Set(farmers.map((f) => f.village)))],
    [farmers]
  );
  const cropOptions = useMemo(
    () => ['All', ...Array.from(new Set(farmers.map((f) => f.cropType)))],
    [farmers]
  );
  const statusOptions = ['All', 'Active', 'Idle', 'Scheduled', 'Alert'];

  // Filtered farmers list
  const filteredFarmers = useMemo(() => {
    return farmers.filter((farmer) => {
      const matchesSearch =
        searchQuery === '' ||
        farmer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farmer.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farmer.village.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farmer.cropType.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesVillage = selectedVillage === 'All' || farmer.village === selectedVillage;
      const matchesCrop = selectedCrop === 'All' || farmer.cropType === selectedCrop;
      const matchesStatus = selectedStatus === 'All' || farmer.irrigationStatus === selectedStatus;

      return matchesSearch && matchesVillage && matchesCrop && matchesStatus;
    });
  }, [farmers, searchQuery, selectedVillage, selectedCrop, selectedStatus]);

  // Paginated records
  const totalPages = Math.ceil(filteredFarmers.length / itemsPerPage) || 1;
  const paginatedFarmers = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredFarmers.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredFarmers, currentPage]);

  // Handle Add Submit
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `FARM-${1000 + farmers.length + 1}`;
    const newFarmer: Farmer = {
      ...formData,
      id: newId,
      lastIrrigated: 'Just added',
    };
    onAddFarmer(newFarmer);
    setShowAddModal(false);
    resetForm();
  };

  // Handle Edit Submit
  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFarmer) return;
    const updatedFarmer: Farmer = {
      ...selectedFarmer,
      ...formData,
    };
    onEditFarmer(updatedFarmer);
    setShowEditModal(false);
    setSelectedFarmer(null);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      village: 'Green Valley (Kheda)',
      contact: '+91 ',
      farmSize: 10,
      cropType: 'Wheat (HD-2967)',
      soilType: 'Alluvial Loam',
      irrigationStatus: 'Active',
      waterRequirement: 4500,
    });
  };

  const openEdit = (farmer: Farmer) => {
    setSelectedFarmer(farmer);
    setFormData({
      name: farmer.name,
      village: farmer.village,
      contact: farmer.contact,
      farmSize: farmer.farmSize,
      cropType: farmer.cropType,
      soilType: farmer.soilType,
      irrigationStatus: farmer.irrigationStatus,
      waterRequirement: farmer.waterRequirement,
    });
    setShowEditModal(true);
  };

  const openView = (farmer: Farmer) => {
    setSelectedFarmer(farmer);
    setShowViewModal(true);
  };

  const openDelete = (farmer: Farmer) => {
    setSelectedFarmer(farmer);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (selectedFarmer) {
      onDeleteFarmer(selectedFarmer.id);
      setShowDeleteModal(false);
      setSelectedFarmer(null);
    }
  };

  // CSV Export
  const exportToCSV = () => {
    const headers = [
      'Farmer ID,Name,Village,Contact,Farm Size (Acres),Crop Type,Soil Type,Irrigation Status,Water Req (L/day),Last Irrigated',
    ];
    const rows = filteredFarmers.map(
      (f) =>
        `"${f.id}","${f.name}","${f.village}","${f.contact}",${f.farmSize},"${f.cropType}","${f.soilType}","${f.irrigationStatus}",${f.waterRequirement},"${f.lastIrrigated}"`
    );
    const blob = new Blob([[headers, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Farmer_Database_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // PDF Print export
  const exportToPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-card p-6 rounded-3xl border border-emerald-500/15">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              Farmer Directory & Land Records Management
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage registered farmers, crop acreage, soil classifications, and automated water allocation schedules.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={exportToCSV}
            className="px-4 py-2 rounded-2xl bg-emerald-50 dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 hover:bg-emerald-100 font-bold text-xs flex items-center gap-2 transition"
            title="Export Directory to CSV / Excel"
          >
            <FileSpreadsheet size={16} />
            <span>Export CSV</span>
          </button>

          <button
            onClick={exportToPDF}
            className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-200 font-bold text-xs flex items-center gap-2 transition"
            title="Print / Save PDF Report"
          >
            <FileText size={16} />
            <span>Print PDF</span>
          </button>

          <button
            onClick={() => {
              resetForm();
              setShowAddModal(true);
            }}
            className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition active:scale-95"
          >
            <Plus size={16} />
            <span>Add New Farmer</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="glass-card p-4 rounded-3xl border border-emerald-500/15 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by ID, Name, Village, Crop..."
            className="w-full pl-10 pr-4 py-2 rounded-2xl text-xs bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto text-xs">
          <div className="flex items-center gap-1.5 text-slate-500 font-semibold">
            <Filter size={14} className="text-emerald-600" />
            <span>Filters:</span>
          </div>

          {/* Village Filter */}
          <select
            value={selectedVillage}
            onChange={(e) => {
              setSelectedVillage(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="All">All Villages</option>
            {villageOptions.filter((v) => v !== 'All').map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>

          {/* Crop Filter */}
          <select
            value={selectedCrop}
            onChange={(e) => {
              setSelectedCrop(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="All">All Crops</option>
            {cropOptions.filter((c) => c !== 'All').map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            {statusOptions.map((st) => (
              <option key={st} value={st}>
                Status: {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Data Table */}
      <div className="glass-card rounded-3xl border border-emerald-500/15 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-emerald-50/80 dark:bg-slate-800/90 uppercase font-bold text-slate-600 dark:text-slate-400 border-b border-emerald-500/15">
              <tr>
                <th className="py-3.5 px-4">Farmer ID</th>
                <th className="py-3.5 px-4">Name</th>
                <th className="py-3.5 px-4">Village / Location</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Farm Size</th>
                <th className="py-3.5 px-4">Crop Type</th>
                <th className="py-3.5 px-4">Soil Type</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Water Req. (L/day)</th>
                <th className="py-3.5 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {paginatedFarmers.length === 0 ? (
                <tr>
                  <td colSpan={10} className="text-center py-10 text-slate-400">
                    No matching farmer records found.
                  </td>
                </tr>
              ) : (
                paginatedFarmers.map((farmer) => (
                  <tr
                    key={farmer.id}
                    className="hover:bg-emerald-50/40 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      {farmer.id}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-slate-100">
                      {farmer.name}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                      {farmer.village}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-500 dark:text-slate-400">
                      {farmer.contact}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-200">
                      {farmer.farmSize} Acres
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded-full text-[11px]">
                        {farmer.cropType}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-600 dark:text-slate-300">
                      {farmer.soilType}
                    </td>
                    <td className="py-3.5 px-4">
                      {farmer.irrigationStatus === 'Active' && (
                        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full text-[11px]">
                          <CheckCircle size={10} /> Active
                        </span>
                      )}
                      {farmer.irrigationStatus === 'Scheduled' && (
                        <span className="inline-flex items-center gap-1 bg-sky-100 text-sky-800 dark:bg-sky-950/80 dark:text-sky-300 font-bold px-2 py-0.5 rounded-full text-[11px]">
                          <Clock size={10} /> Scheduled
                        </span>
                      )}
                      {farmer.irrigationStatus === 'Alert' && (
                        <span className="inline-flex items-center gap-1 bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 font-bold px-2 py-0.5 rounded-full text-[11px]">
                          <AlertCircle size={10} /> Alert
                        </span>
                      )}
                      {farmer.irrigationStatus === 'Idle' && (
                        <span className="inline-flex items-center gap-1 bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 font-bold px-2 py-0.5 rounded-full text-[11px]">
                          Idle
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-teal-700 dark:text-teal-400">
                      {farmer.waterRequirement.toLocaleString()} L
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => openView(farmer)}
                          className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-emerald-950 text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition"
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => openEdit(farmer)}
                          className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-950 text-slate-600 dark:text-slate-300 hover:text-sky-600 transition"
                          title="Edit Record"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => openDelete(farmer)}
                          className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-100 dark:hover:bg-rose-950 text-slate-600 dark:text-slate-300 hover:text-rose-600 transition"
                          title="Delete Farmer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 bg-emerald-50/50 dark:bg-slate-800/50 border-t border-emerald-500/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p className="text-slate-500 dark:text-slate-400">
            Showing <span className="font-bold text-slate-800 dark:text-slate-200">{paginatedFarmers.length}</span> of{' '}
            <span className="font-bold text-slate-800 dark:text-slate-200">{filteredFarmers.length}</span> farmers
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 transition"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="font-bold text-slate-800 dark:text-slate-200 px-3">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 transition"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Add Farmer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg glass-card rounded-3xl border border-emerald-500/20 shadow-2xl p-6 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-lg flex items-center gap-2">
                <Plus className="text-emerald-600" /> Add New Farmer Record
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Farmer Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Contact Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Village / Region
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.village}
                    onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Farm Size (Acres)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formData.farmSize}
                    onChange={(e) => setFormData({ ...formData, farmSize: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Crop Type
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cropType}
                    onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Soil Type
                  </label>
                  <select
                    value={formData.soilType}
                    onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Alluvial Loam">Alluvial Loam</option>
                    <option value="Black Cotton Soil">Black Cotton Soil</option>
                    <option value="Clay Soil">Clay Soil</option>
                    <option value="Sandy Loam">Sandy Loam</option>
                    <option value="Red Loam">Red Loam</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Irrigation Status
                  </label>
                  <select
                    value={formData.irrigationStatus}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        irrigationStatus: e.target.value as Farmer['irrigationStatus'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Idle">Idle</option>
                    <option value="Alert">Alert</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Water Requirement (Liters/day)
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.waterRequirement}
                    onChange={(e) =>
                      setFormData({ ...formData, waterRequirement: parseInt(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Farmer Modal */}
      {showEditModal && selectedFarmer && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg glass-card rounded-3xl border border-emerald-500/20 shadow-2xl p-6 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-lg flex items-center gap-2">
                <Edit className="text-sky-600" /> Edit Farmer Record ({selectedFarmer.id})
              </h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Farmer Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Village
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.village}
                    onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Farm Size (Acres)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formData.farmSize}
                    onChange={(e) => setFormData({ ...formData, farmSize: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Crop Type
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cropType}
                    onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Soil Type
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.soilType}
                    onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Irrigation Status
                  </label>
                  <select
                    value={formData.irrigationStatus}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        irrigationStatus: e.target.value as Farmer['irrigationStatus'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Idle">Idle</option>
                    <option value="Alert">Alert</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Water Requirement (L/day)
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.waterRequirement}
                    onChange={(e) =>
                      setFormData({ ...formData, waterRequirement: parseInt(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-md"
                >
                  Update Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Detail Modal */}
      {showViewModal && selectedFarmer && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-card rounded-3xl border border-emerald-500/20 shadow-2xl p-6 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {selectedFarmer.id}
                </span>
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-lg">
                  {selectedFarmer.name}
                </h3>
              </div>
              <button
                onClick={() => setShowViewModal(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-emerald-50/70 dark:bg-slate-800/60 border border-emerald-500/10 space-y-2">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <MapPin size={14} className="text-emerald-600" />
                  <span className="font-semibold">Village:</span> {selectedFarmer.village}
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <Phone size={14} className="text-emerald-600" />
                  <span className="font-semibold">Phone:</span> {selectedFarmer.contact}
                </div>
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <Layers size={14} className="text-emerald-600" />
                  <span className="font-semibold">Farm Size:</span> {selectedFarmer.farmSize} Acres
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Crop Type</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{selectedFarmer.cropType}</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40">
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Soil Classification</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{selectedFarmer.soilType}</p>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-500/20 flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-teal-800 dark:text-teal-300 font-bold uppercase">
                    Daily Water Req.
                  </p>
                  <p className="text-base font-black text-teal-700 dark:text-teal-300">
                    {selectedFarmer.waterRequirement.toLocaleString()} L / day
                  </p>
                </div>
                <Droplet className="w-6 h-6 text-teal-600 animate-bounce" />
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setShowViewModal(false)}
                className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedFarmer && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm glass-card rounded-3xl border border-rose-500/20 shadow-2xl p-6 text-center space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
              <Trash2 size={24} />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
                Delete Farmer Record?
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Are you sure you want to remove <span className="font-bold text-slate-800 dark:text-slate-200">{selectedFarmer.name}</span> ({selectedFarmer.id})? This action cannot be undone.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
