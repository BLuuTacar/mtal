import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Minus, Settings, X } from 'lucide-react';

const CompanyManagement = ({
  businessCompanies,
  setBusinessCompanies,
  coordinators,
  setCoordinators,
  searchCompanyTerm,
  setSearchCompanyTerm,
  newCoordinatorName,
  setNewCoordinatorName,
  editingCoordinatorId,
  setEditingCoordinatorId,
  editingCoordinatorName,
  setEditingCoordinatorName,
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
  const [showColumnSelector, setShowColumnSelector] = useState(false);
  const [deleteCoordinatorConfirm, setDeleteCoordinatorConfirm] =
    useState(null);
  const [deleteCompanyConfirm, setDeleteCompanyConfirm] = useState(null);

  // Tüm olası sütunlar
  const allColumns = {
    ad: { label: 'İşletme Adı', defaultVisible: true },
    ustaSayisi: { label: 'Usta Sayısı', defaultVisible: false },
    defterTutma: { label: 'Defter Tutma', defaultVisible: false },
    ucretOdeme: { label: 'Ücret Ödeme', defaultVisible: false },
    ustaOgretici: { label: 'Usta Öğretici', defaultVisible: false },
    devletDestegi: { label: 'Devlet Desteği', defaultVisible: false },
    maasDekontuTeslimi: { label: 'Maaş Dekontu', defaultVisible: false },
    koordinator: { label: 'Koordinatör', defaultVisible: true },
    ustaOgreticiAdi: { label: 'Usta Öğr. Adı', defaultVisible: false },
    adres: { label: 'Adres', defaultVisible: false },
  };

  // Varsayılan görünür sütunlar
  const getDefaultVisibleColumns = () => {
    const defaults = {};
    Object.keys(allColumns).forEach((key) => {
      defaults[key] = allColumns[key].defaultVisible;
    });
    return defaults;
  };

  const [visibleColumns, setVisibleColumns] = useState(() => {
    const saved = localStorage.getItem('companyVisibleColumns');
    return saved ? JSON.parse(saved) : getDefaultVisibleColumns();
  });

  // Görünür sütunları kaydet
  useEffect(() => {
    localStorage.setItem(
      'companyVisibleColumns',
      JSON.stringify(visibleColumns)
    );
  }, [visibleColumns]);

  const toggleColumn = (columnKey) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [columnKey]: !prev[columnKey],
    }));
  };

  const resetColumns = () => {
    setVisibleColumns(getDefaultVisibleColumns());
    showToast('Sütunlar varsayılana döndürüldü');
  };

  const t =
    theme === 'light'
      ? {
          card: 'bg-white',
          text: 'text-gray-900',
          textSecondary: 'text-gray-600',
          border: 'border-gray-200',
          hover: 'hover:bg-gray-100',
          input: 'bg-white border-gray-300 text-gray-900',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
          tableHeader: 'bg-gray-100',
          incrementButton: 'text-gray-700',
          dropdown: 'bg-white border-gray-200 shadow-lg',
        }
      : {
          card: 'bg-gray-800',
          text: 'text-gray-100',
          textSecondary: 'text-gray-400',
          border: 'border-gray-700',
          hover: 'hover:bg-gray-700',
          input: 'bg-gray-700 border-gray-600 text-gray-100',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          buttonSecondary: 'bg-gray-700 hover:bg-gray-600 text-gray-200',
          tableHeader: 'bg-gray-700',
          incrementButton: 'text-white',
          dropdown: 'bg-gray-800 border-gray-600 shadow-2xl',
        };

  const filteredCompanies = businessCompanies.filter((c) =>
    c.ad.toLowerCase().includes(searchCompanyTerm.toLowerCase())
  );

  const addCoordinator = () => {
    if (newCoordinatorName.trim()) {
      setCoordinators([
        ...coordinators,
        { id: Date.now(), ad: newCoordinatorName.trim() },
      ]);
      setNewCoordinatorName('');
      showToast('Koordinatör eklendi!');
    }
  };

  const deleteCoordinator = (id) => {
    const filtered = coordinators.filter((c) => c.id !== id);
    setCoordinators(filtered);
    showToast('Koordinatör silindi!');
    setDeleteCoordinatorConfirm(null);
  };

  const startEditingCoordinator = (id, name) => {
    setEditingCoordinatorId(id);
    setEditingCoordinatorName(name);
  };

  const saveEditingCoordinator = () => {
    setCoordinators(
      coordinators.map((c) =>
        c.id === editingCoordinatorId ? { ...c, ad: editingCoordinatorName } : c
      )
    );
    setEditingCoordinatorId(null);
    setEditingCoordinatorName('');
    showToast('Koordinatör güncellendi!');
  };

  const cancelEditingCoordinator = () => {
    setEditingCoordinatorId(null);
    setEditingCoordinatorName('');
  };

  const openCompanyModal = (mode, company = {}) => {
    setModalMode(mode);
    if (mode === 'edit') {
      setEditingId(company.id);
      // Düzenleme modunda tüm mevcut değerleri koru
      setFormData({
        ad: company.ad || '',
        ustaSayisi: company.ustaSayisi || 1,
        defterTutma: company.defterTutma || 'EVET',
        ucretOdeme: company.ucretOdeme || 'EVET',
        ustaOgretici: company.ustaOgretici || 'VAR',
        devletDestegi: company.devletDestegi || 'EVET',
        maasDekontuTeslimi: company.maasDekontuTeslimi || 'EVET',
        koordinatorId: company.koordinatorId || '',
        ustaOgreticiAdi: company.ustaOgreticiAdi || '',
        adres: company.adres || '',
      });
    } else {
      // Yeni ekleme için ön tanımlı değerler
      setFormData({
        ustaSayisi: 1,
        defterTutma: 'EVET',
        ucretOdeme: 'EVET',
        ustaOgretici: 'VAR',
        devletDestegi: 'EVET',
        maasDekontuTeslimi: 'EVET',
      });
    }
    setShowModal(true);
  };

  const saveCompany = () => {
    if (!formData.ad) {
      showToast('İşletme adı gerekli!', 'error');
      return;
    }

    if (modalMode === 'add') {
      setBusinessCompanies([
        ...businessCompanies,
        { ...formData, id: Date.now() },
      ]);
      showToast('İşletme eklendi!');
    } else {
      setBusinessCompanies(
        businessCompanies.map((c) =>
          c.id === editingId ? { ...formData, id: editingId } : c
        )
      );
      showToast('İşletme güncellendi!');
    }
    setShowModal(false);
    setFormData({});
  };

  // Usta sayısını artır/azalt fonksiyonları
  const increaseUstaSayisi = () => {
    const current = formData.ustaSayisi || 1;
    if (current < 10) {
      setFormData({ ...formData, ustaSayisi: current + 1 });
    }
  };

  const decreaseUstaSayisi = () => {
    const current = formData.ustaSayisi || 1;
    if (current > 1) {
      setFormData({ ...formData, ustaSayisi: current - 1 });
    }
  };

  if (activeTab !== 'isletme') return null;

  // Görünür sütun sayısı (İşlemler hariç)
  const visibleColumnCount = Object.values(visibleColumns).filter(
    (v) => v
  ).length;

  return (
    <div className="p-6">
      {/* Koordinatör Yönetimi */}
      <div className={`${t.card} rounded-lg border ${t.border} p-6 mb-8`}>
        <h2
          className={`font-bold ${t.text} mb-6`}
          style={{ fontSize: `${fontSize + 10}px` }}
        >
          Koordinatörler
        </h2>

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Yeni koordinatör ekle..."
            value={newCoordinatorName}
            onChange={(e) => setNewCoordinatorName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addCoordinator()}
            className={`flex-1 px-4 py-2 rounded-lg border ${t.input}`}
            style={{ fontSize: `${fontSize}px` }}
          />
          <button
            onClick={addCoordinator}
            className={`px-4 py-2 rounded-lg ${t.button}`}
            style={{ fontSize: `${fontSize}px` }}
          >
            Ekle
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {coordinators.map((coord) => (
            <div
              key={coord.id}
              className={`${t.card} border ${t.border} rounded-lg p-4`}
            >
              {editingCoordinatorId === coord.id ? (
                <div className="flex flex-col gap-2">
                  <input
                    type="text"
                    value={editingCoordinatorName}
                    onChange={(e) => setEditingCoordinatorName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEditingCoordinator();
                      else if (e.key === 'Escape') cancelEditingCoordinator();
                    }}
                    className={`w-full px-2 py-1 rounded border ${t.input}`}
                    style={{ fontSize: `${fontSize}px` }}
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={saveEditingCoordinator}
                      className="flex-1 p-1 rounded bg-green-600 hover:bg-green-700 text-white text-xs"
                    >
                      Kaydet
                    </button>
                    <button
                      onClick={cancelEditingCoordinator}
                      className="flex-1 p-1 rounded bg-gray-400 hover:bg-gray-500 text-white text-xs"
                    >
                      İptal
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-center">
                  <span
                    className={t.text}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {coord.ad}
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={() =>
                        startEditingCoordinator(coord.id, coord.ad)
                      }
                      className="p-2 rounded bg-blue-100 hover:bg-blue-200 text-blue-600 transition"
                      title="Düzenle"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => setDeleteCoordinatorConfirm(coord.id)}
                      className="p-2 rounded bg-red-100 hover:bg-red-200 text-red-600 transition"
                      title="Sil"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {coordinators.length === 0 && (
            <div
              className={`p-4 rounded-lg text-center ${t.textSecondary} col-span-full`}
              style={{ fontSize: `${fontSize}px` }}
            >
              Henüz koordinatör eklenmemiş
            </div>
          )}
        </div>
      </div>

      {/* İşletme Yönetimi */}
      <div className={`${t.card} rounded-lg border ${t.border} p-6 mb-6`}>
        <div className="flex justify-between items-center mb-6">
          <h2
            className={`font-bold ${t.text}`}
            style={{ fontSize: `${fontSize + 10}px` }}
          >
            İşletme Bilgileri
          </h2>
          <div className="flex gap-3">
            {/* Sütun Seçici Butonu */}
            <div className="relative">
              <button
                onClick={() => setShowColumnSelector(!showColumnSelector)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <Settings size={20} />
                Sütunlar
              </button>

              {/* Sütun Seçici Dropdown */}
              {showColumnSelector && (
                <div
                  className={`absolute right-0 top-full mt-2 ${t.dropdown} rounded-lg border ${t.border} p-4 z-50 min-w-[280px]`}
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3
                      className={`font-bold ${t.text}`}
                      style={{ fontSize: `${fontSize}px` }}
                    >
                      Görünür Sütunlar
                    </h3>
                    <button
                      onClick={() => setShowColumnSelector(false)}
                      className={`p-1 rounded ${t.hover}`}
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="space-y-2 mb-4">
                    {Object.entries(allColumns).map(([key, column]) => (
                      <label
                        key={key}
                        className={`flex items-center gap-3 p-2 rounded ${t.hover} cursor-pointer`}
                      >
                        <input
                          type="checkbox"
                          checked={visibleColumns[key]}
                          onChange={() => toggleColumn(key)}
                          className="w-4 h-4 cursor-pointer"
                        />
                        <span
                          className={t.text}
                          style={{ fontSize: `${fontSize - 1}px` }}
                        >
                          {column.label}
                        </span>
                      </label>
                    ))}
                  </div>

                  <button
                    onClick={resetColumns}
                    className={`w-full px-3 py-2 rounded ${t.buttonSecondary}`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Varsayılana Dön
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => openCompanyModal('add')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${t.button}`}
              style={{ fontSize: `${fontSize}px` }}
            >
              <Plus size={20} />
              Yeni İşletme
            </button>
          </div>
        </div>

        {/* Arama */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="İşletme adı ile ara..."
            value={searchCompanyTerm}
            onChange={(e) => setSearchCompanyTerm(e.target.value)}
            className={`w-full px-4 py-3 rounded-lg border ${t.input}`}
            style={{ fontSize: `${fontSize}px` }}
          />
        </div>

        {/* Tablo */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={t.tableHeader}>
              <tr>
                {visibleColumns.ad && (
                  <th
                    className={`px-4 py-3 text-left ${t.text} font-semibold`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    İşletme Adı
                  </th>
                )}
                {visibleColumns.ustaSayisi && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Usta Sayısı
                  </th>
                )}
                {visibleColumns.defterTutma && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Defter Tutma
                  </th>
                )}
                {visibleColumns.ucretOdeme && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Ücret Ödeme
                  </th>
                )}
                {visibleColumns.ustaOgretici && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Usta Öğretici
                  </th>
                )}
                {visibleColumns.devletDestegi && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Devlet Desteği
                  </th>
                )}
                {visibleColumns.maasDekontuTeslimi && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Maaş Dekontu
                  </th>
                )}
                {visibleColumns.koordinator && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Koordinatör
                  </th>
                )}
                {visibleColumns.ustaOgreticiAdi && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Usta Öğr. Adı
                  </th>
                )}
                {visibleColumns.adres && (
                  <th
                    className={`px-4 py-3 text-center ${t.text} font-semibold`}
                    style={{ fontSize: `${fontSize - 1}px` }}
                  >
                    Adres
                  </th>
                )}
                <th
                  className={`px-4 py-3 text-center ${t.text} font-semibold`}
                  style={{ fontSize: `${fontSize - 1}px` }}
                >
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCompanies.length === 0 ? (
                <tr>
                  <td
                    colSpan={visibleColumnCount + 1}
                    className={`px-4 py-8 text-center ${t.textSecondary}`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {searchCompanyTerm
                      ? 'Sonuç bulunamadı'
                      : 'Henüz işletme eklenmemiş'}
                  </td>
                </tr>
              ) : (
                filteredCompanies.map((company) => (
                  <tr
                    key={company.id}
                    className={`border-t ${t.border} ${t.hover}`}
                  >
                    {visibleColumns.ad && (
                      <td
                        className={`px-4 py-3 ${t.text}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {company.ad}
                      </td>
                    )}
                    {visibleColumns.ustaSayisi && (
                      <td
                        className={`px-4 py-3 text-center ${t.text}`}
                        style={{ fontSize: `${fontSize}px` }}
                      >
                        {company.ustaSayisi || '-'}
                      </td>
                    )}
                    {visibleColumns.defterTutma && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.defterTutma || '-'}
                      </td>
                    )}
                    {visibleColumns.ucretOdeme && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.ucretOdeme || '-'}
                      </td>
                    )}
                    {visibleColumns.ustaOgretici && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.ustaOgretici || '-'}
                      </td>
                    )}
                    {visibleColumns.devletDestegi && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.devletDestegi || '-'}
                      </td>
                    )}
                    {visibleColumns.maasDekontuTeslimi && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.maasDekontuTeslimi || '-'}
                      </td>
                    )}
                    {visibleColumns.koordinator && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {coordinators.find(
                          (c) => c.id === company.koordinatorId
                        )?.ad || '-'}
                      </td>
                    )}
                    {visibleColumns.ustaOgreticiAdi && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.ustaOgreticiAdi || '-'}
                      </td>
                    )}
                    {visibleColumns.adres && (
                      <td
                        className={`px-4 py-3 text-center ${t.textSecondary}`}
                        style={{ fontSize: `${fontSize - 1}px` }}
                      >
                        {company.adres
                          ? company.adres.length > 30
                            ? company.adres.substring(0, 30) + '...'
                            : company.adres
                          : '-'}
                      </td>
                    )}
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openCompanyModal('edit', company)}
                          className={`p-2 rounded ${t.buttonSecondary}`}
                          title="Düzenle"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteCompanyConfirm(company.id)}
                          className="p-2 rounded bg-red-100 hover:bg-red-200 text-red-600"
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

      {/* İşletme Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div
            className={`${t.card} rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto`}
          >
            <h3
              className={`font-bold mb-6 ${t.text}`}
              style={{ fontSize: `${fontSize + 6}px` }}
            >
              {modalMode === 'add' ? 'Yeni İşletme Ekle' : 'İşletme Düzenle'}
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* İşletme Adı */}
              <div className="col-span-2">
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  İşletme Adı <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="İşletme adı"
                  value={formData.ad || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, ad: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              {/* Usta Sayısı */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Usta Sayısı <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={decreaseUstaSayisi}
                    disabled={formData.ustaSayisi <= 1}
                    className={`p-2 rounded border ${t.border} ${
                      t.incrementButton
                    } ${
                      formData.ustaSayisi <= 1
                        ? 'opacity-50 cursor-not-allowed'
                        : t.hover
                    }`}
                  >
                    <Minus size={20} />
                  </button>
                  <div
                    className={`flex-1 px-4 py-2 rounded border ${t.input} text-center font-semibold`}
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {formData.ustaSayisi || 1}
                  </div>
                  <button
                    type="button"
                    onClick={increaseUstaSayisi}
                    disabled={formData.ustaSayisi >= 10}
                    className={`p-2 rounded border ${t.border} ${
                      t.incrementButton
                    } ${
                      formData.ustaSayisi >= 10
                        ? 'opacity-50 cursor-not-allowed'
                        : t.hover
                    }`}
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              {/* Defter Tutma */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Defter Tutma
                </label>
                <select
                  value={formData.defterTutma || 'EVET'}
                  onChange={(e) =>
                    setFormData({ ...formData, defterTutma: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="EVET">EVET</option>
                  <option value="HAYIR">HAYIR</option>
                  <option value="EVET/HAYIR">EVET/HAYIR</option>
                </select>
              </div>

              {/* Ücret Ödeme */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Ücret Ödeme
                </label>
                <select
                  value={formData.ucretOdeme || 'EVET'}
                  onChange={(e) =>
                    setFormData({ ...formData, ucretOdeme: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="EVET">EVET</option>
                  <option value="HAYIR">HAYIR</option>
                  <option value="EVET/HAYIR">EVET/HAYIR</option>
                </select>
              </div>

              {/* Usta Öğretici */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Usta Öğretici
                </label>
                <select
                  value={formData.ustaOgretici || 'VAR'}
                  onChange={(e) =>
                    setFormData({ ...formData, ustaOgretici: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="VAR">VAR</option>
                  <option value="YOK">YOK</option>
                </select>
              </div>

              {/* Devlet Desteği */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Devlet Desteği
                </label>
                <select
                  value={formData.devletDestegi || 'EVET'}
                  onChange={(e) =>
                    setFormData({ ...formData, devletDestegi: e.target.value })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="EVET">EVET</option>
                  <option value="HAYIR">HAYIR</option>
                  <option value="EVET/HAYIR">EVET/HAYIR</option>
                </select>
              </div>

              {/* Maaş Dekontu Teslimi */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Maaş Dekontu Teslimi
                </label>
                <select
                  value={formData.maasDekontuTeslimi || 'EVET'}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      maasDekontuTeslimi: e.target.value,
                    })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="EVET">EVET</option>
                  <option value="HAYIR">HAYIR</option>
                  <option value="EVET/HAYIR">EVET/HAYIR</option>
                </select>
              </div>

              {/* Koordinatör */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Koordinatör
                </label>
                <select
                  value={formData.koordinatorId || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      koordinatorId: Number(e.target.value),
                    })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  <option value="">Seçiniz...</option>
                  {coordinators.map((coord) => (
                    <option key={coord.id} value={coord.id}>
                      {coord.ad}
                    </option>
                  ))}
                </select>
              </div>

              {/* Usta Öğretici Adı */}
              <div>
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Usta Öğretici Adı
                </label>
                <input
                  type="text"
                  placeholder="Usta öğretici adı"
                  value={formData.ustaOgreticiAdi || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ustaOgreticiAdi: e.target.value,
                    })
                  }
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>

              {/* Adres */}
              <div className="col-span-2">
                <label
                  className={`block mb-2 ${t.text}`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  Adres
                </label>
                <textarea
                  placeholder="İşletme adresi"
                  value={formData.adres || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, adres: e.target.value })
                  }
                  rows="3"
                  className={`w-full px-4 py-2 rounded border ${t.input}`}
                  style={{ fontSize: `${fontSize}px` }}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={saveCompany}
                className={`flex-1 px-4 py-3 rounded ${t.button}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                {modalMode === 'add' ? 'Ekle' : 'Güncelle'}
              </button>
              <button
                onClick={() => setShowModal(false)}
                className={`flex-1 px-4 py-3 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Koordinatör Silme Onay Modal */}
      {deleteCoordinatorConfirm && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              deleteCoordinator(deleteCoordinatorConfirm);
            } else if (e.key === 'Escape') {
              setDeleteCoordinatorConfirm(null);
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
                {
                  coordinators.find((c) => c.id === deleteCoordinatorConfirm)
                    ?.ad
                }
              </span>{' '}
              koordinatörünü silmek istediğinizden emin misiniz?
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
                onClick={() => deleteCoordinator(deleteCoordinatorConfirm)}
                className="flex-1 px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                style={{ fontSize: `${fontSize}px` }}
                autoFocus
              >
                Sil
              </button>
              <button
                onClick={() => setDeleteCoordinatorConfirm(null)}
                className={`flex-1 px-4 py-2 rounded ${t.buttonSecondary}`}
                style={{ fontSize: `${fontSize}px` }}
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* İşletme Silme Onay Modal */}
      {deleteCompanyConfirm && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              setBusinessCompanies(
                businessCompanies.filter((c) => c.id !== deleteCompanyConfirm)
              );
              showToast('İşletme silindi!');
              setDeleteCompanyConfirm(null);
            } else if (e.key === 'Escape') {
              setDeleteCompanyConfirm(null);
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
                {
                  businessCompanies.find((c) => c.id === deleteCompanyConfirm)
                    ?.ad
                }
              </span>{' '}
              işletmesini silmek istediğinizden emin misiniz?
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
                onClick={() => {
                  setBusinessCompanies(
                    businessCompanies.filter(
                      (c) => c.id !== deleteCompanyConfirm
                    )
                  );
                  showToast('İşletme silindi!');
                  setDeleteCompanyConfirm(null);
                }}
                className="flex-1 px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                style={{ fontSize: `${fontSize}px` }}
                autoFocus
              >
                Sil
              </button>
              <button
                onClick={() => setDeleteCompanyConfirm(null)}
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

export default CompanyManagement;