import React, { useState, useEffect, useRef } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const StudentManagement = ({
  students,
  setStudents,
  searchTerm,
  setSearchTerm,
  dallar,
  businessCompanies,
  showModal,
  setShowModal,
  modalMode,
  setModalMode,
  formData,
  setFormData,
  editingId,
  setEditingId,
  showToast,
  theme,
  fontSize,
  activeTab,
}) => {
  const [deleteStudentConfirm, setDeleteStudentConfirm] = useState(null);
  const modalRef = useRef(null);

  // Modal açıldığında otomatik focus
  useEffect(() => {
    if (showModal && modalRef.current) {
      modalRef.current.focus();
    }
  }, [showModal]);

  const t =
    theme === 'light'
      ? {
          bg: 'bg-gray-50',
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-600',
          border: 'border-gray-200',
          hover: 'hover:bg-gray-100',
          input: 'bg-white border-gray-300 text-gray-900',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
          tableHeader: 'bg-gray-100',
          tableRow: 'hover:bg-gray-50',
        }
      : {
          bg: 'bg-gray-900',
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          hover: 'hover:bg-gray-700',
          input: 'bg-gray-700 border-gray-600 text-gray-100',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200',
          tableHeader: 'bg-gray-700',
          tableRow: 'hover:bg-gray-700',
        };

  const filteredStudents = students.filter(
    (s) =>
      s.ad.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.soyad.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.numara.includes(searchTerm)
  );

  const saveOgrenci = () => {
    if (
      !formData.ad ||
      !formData.soyad ||
      !formData.numara ||
      !formData.sinif ||
      !formData.dalId
    ) {
      showToast('Ad, soyad, numara, sınıf ve dal alanları zorunludur!', 'error');
      return;
    }

    if (modalMode === 'add') {
      setStudents([...students, { ...formData, id: Date.now() }]);
      showToast('Öğrenci eklendi!');
    } else {
      setStudents(
        students.map((s) =>
          s.id === editingId ? { ...formData, id: editingId } : s
        )
      );
      showToast('Öğrenci güncellendi!');
    }
    setShowModal(false);
    setFormData({});
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
    showToast('Öğrenci silindi!');
    setDeleteStudentConfirm(null);
  };

  if (activeTab !== 'ogrenci') return null;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2
          className={`font-bold ${t.text}`}
          style={{ fontSize: `${fontSize + 10}px` }}
        >
          Öğrenci İşlemleri
        </h2>
        <button
          onClick={() => {
            setModalMode('add');
            setFormData({});
            setShowModal(true);
          }}
          className={`px-4 py-2 rounded ${t.button} flex items-center gap-2`}
          style={{ fontSize: `${fontSize}px` }}
        >
          <Plus size={20} /> Yeni Öğrenci
        </button>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Öğrenci ara (ad, soyad veya numara)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
          style={{ fontSize: `${fontSize}px` }}
        />
      </div>

      <div
        className={`${t.card} rounded-lg border ${t.border} overflow-hidden`}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={t.tableHeader}>
              <tr>
                <th
                  className={`px-4 py-3 text-left ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Ad
                </th>
                <th
                  className={`px-4 py-3 text-left ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Soyad
                </th>
                <th
                  className={`px-4 py-3 text-left ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Numara
                </th>
                <th
                  className={`px-4 py-3 text-left ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Sınıf
                </th>
                <th
                  className={`px-4 py-3 text-left ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Dal
                </th>
                <th
                  className={`px-4 py-3 text-left ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  İşletme
                </th>
                <th
                  className={`px-4 py-3 text-center ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className={`px-4 py-8 text-center ${t.textSecondary}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {searchTerm
                      ? 'Sonuç bulunamadı'
                      : 'Henüz öğrenci eklenmemiş'}
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id} className={t.tableRow}>
                    <td
                      className={`px-4 py-3 ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {student.ad}
                    </td>
                    <td
                      className={`px-4 py-3 ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {student.soyad}
                    </td>
                    <td
                      className={`px-4 py-3 ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {student.numara}
                    </td>
                    <td
                      className={`px-4 py-3 ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {student.sinif}
                    </td>
                    <td
                      className={`px-4 py-3 ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {dallar.find((d) => d.id === student.dalId)?.ad || '-'}
                    </td>
                    <td
                      className={`px-4 py-3 ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      {businessCompanies.find((c) => c.id === student.isletmeId)
                        ?.ad || '-'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => {
                            setModalMode('edit');
                            setEditingId(student.id);
                            setFormData(student);
                            setShowModal(true);
                          }}
                          className="p-2 rounded bg-blue-600 hover:bg-blue-700 text-white"
                          title="Düzenle"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteStudentConfirm(student.id)}
                          className="p-2 rounded bg-red-600 hover:bg-red-700 text-white"
                          title="Sil"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ekleme/Düzenleme Modal */}
      {showModal && (
        <div 
          ref={modalRef}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              saveOgrenci();
            } else if (e.key === 'Escape') {
              setShowModal(false);
              setFormData({});
            }
          }}
          tabIndex={0}
        >
          <div
            className={`${t.card} rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto`}
          >
            <h3
              className={`font-bold mb-6 ${t.text}`}
              style={{ fontSize: `${fontSize + 6}px` }}
            >
              {modalMode === 'add' ? 'Yeni Öğrenci Ekle' : 'Öğrenci Düzenle'}
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Ad
                </label>
                <input
                  type="text"
                  value={formData.ad || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, ad: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Soyad
                </label>
                <input
                  type="text"
                  value={formData.soyad || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, soyad: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Numara
                </label>
                <input
                  type="text"
                  value={formData.numara || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, numara: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Sınıf
                </label>
                <select
                  value={formData.sinif || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, sinif: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="">Seçiniz...</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                  <option value="11">11</option>
                  <option value="12">12</option>
                </select>
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Dal
                </label>
                <select
                  value={formData.dalId || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, dalId: Number(e.target.value) })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="">Seçiniz...</option>
                  {dallar.map((dal) => (
                    <option key={dal.id} value={dal.id}>
                      {dal.ad}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className={`block mb-2 font-semibold ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  İşletme
                </label>
                <select
                  value={formData.isletmeId || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isletmeId: Number(e.target.value),
                    })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="">Seçiniz...</option>
                  {businessCompanies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.ad}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div
              className={`mb-4 p-3 rounded ${
                theme === 'light' ? 'bg-gray-100' : 'bg-gray-700'
              }`}
            >
              <p
                className={`text-sm ${t.textSecondary}`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                💡 <strong>Enter</strong> = Kaydet | <strong>Esc</strong> =
                İptal
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={saveOgrenci}
                className={`flex-1 px-4 py-3 rounded ${t.button}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                {modalMode === 'add' ? 'Ekle' : 'Güncelle'}
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setFormData({});
                }}
                className={`flex-1 px-4 py-3 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Silme Onay Modal */}
      {deleteStudentConfirm && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              deleteStudent(deleteStudentConfirm);
            } else if (e.key === 'Escape') {
              setDeleteStudentConfirm(null);
            }
          }}
          tabIndex={0}
          autoFocus
        >
          <div className={`${t.card} rounded-lg p-6 max-w-md w-full mx-4`}>
            <h3
              className={`font-bold mb-4 ${t.text}`}
              style={{ fontSize: `${fontSize + 6}px` }}
            >
              ⚠️ Silme Onayı
            </h3>
            <p
              className={`mb-6 ${t.text}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <span className="font-semibold">
                {students.find((s) => s.id === deleteStudentConfirm)?.ad}{' '}
                {students.find((s) => s.id === deleteStudentConfirm)?.soyad}
              </span>{' '}
              öğrencisini silmek istediğinizden emin misiniz?
            </p>
            <div
              className={`mb-4 p-3 rounded ${
                theme === 'light' ? 'bg-gray-100' : 'bg-gray-700'
              }`}
            >
              <p
                className={`text-sm ${t.textSecondary}`}
                style={{ fontSize: `${fontSize - 2}px` }}
              >
                💡 <strong>Enter</strong> = Sil | <strong>Esc</strong> = İptal
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => deleteStudent(deleteStudentConfirm)}
                className="flex-1 px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                style={{ fontSize: `${fontSize}px` }}
                autoFocus
              >
                Sil
              </button>
              <button
                onClick={() => setDeleteStudentConfirm(null)}
                className={`flex-1 px-4 py-2 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentManagement;