import { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import Modal from '../ui/Modal';

export default function EquipmentFormModal({
  isOpen,
  onClose,
  onSave,
  initialData = null,
  rooms = [],
  responsibles = [],
}) {
  const [formData, setFormData] = useState({
    inventory_number: '',
    name: '',
    category: 'Системный блок',
    purchase_date: '',
    cost: '',
    room_id: '',
    responsible_person_id: '',
    status: 'Исправна',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          inventory_number: initialData.inventory_number || '',
          name: initialData.name || '',
          category: initialData.category || 'Системный блок',
          purchase_date: initialData.purchase_date || '',
          cost: initialData.cost ?? '',
          room_id: initialData.room_id || (rooms[0]?.id ?? ''),
          responsible_person_id: initialData.responsible_person_id || (responsibles[0]?.id ?? ''),
          status: initialData.status || 'Исправна',
        });
      } else {
        setFormData({
          inventory_number: '',
          name: '',
          category: 'Системный блок',
          purchase_date: new Date().toISOString().slice(0, 10),
          cost: '',
          room_id: rooms[0]?.id ?? '',
          responsible_person_id: responsibles[0]?.id ?? '',
          status: 'Исправна',
        });
      }
      setErrors({});
    }
  }, [isOpen, initialData, rooms, responsibles]);

  const validate = () => {
    const newErrors = {};
    if (!formData.inventory_number.trim()) {
      newErrors.inventory_number = 'Обязательное поле';
    }
    if (!formData.name.trim()) {
      newErrors.name = 'Обязательное поле';
    }
    if (!formData.purchase_date) {
      newErrors.purchase_date = 'Укажите дату покупки';
    }
    if (formData.cost === '' || Number(formData.cost) <= 0) {
      newErrors.cost = 'Укажите корректную стоимость';
    }
    if (!formData.room_id) {
      newErrors.room_id = 'Выберите аудиторию';
    }
    if (!formData.responsible_person_id) {
      newErrors.responsible_person_id = 'Выберите ответственного';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(formData);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Редактирование единицы техники' : 'Добавление единицы техники'}
      subtitle={
        initialData
          ? 'Измените необходимые характеристики оборудования'
          : 'Заполните данные для добавления оборудования в реестр'
      }
    >
      <form onSubmit={handleSubmit}>
        <div className="modal-form-grid">
          {/* Инвентарный номер */}
          <div className="m-form-group">
            <label>Инвентарный номер</label>
            <div className="input-icon-wrap">
              <input
                type="text"
                className={`m-input ${errors.inventory_number ? 'm-input-error' : ''}`}
                placeholder="Например, УКТ-000147"
                value={formData.inventory_number}
                onChange={(e) => handleChange('inventory_number', e.target.value)}
              />
              {errors.inventory_number && (
                <AlertCircle size={16} className="input-error-icon" />
              )}
            </div>
            {errors.inventory_number && (
              <span className="field-error-text">{errors.inventory_number}</span>
            )}
          </div>

          {/* Наименование */}
          <div className="m-form-group">
            <label>Наименование</label>
            <div className="input-icon-wrap">
              <input
                type="text"
                className={`m-input ${errors.name ? 'm-input-error' : ''}`}
                placeholder="Системный блок HP ProDesk"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
              />
              {errors.name && <AlertCircle size={16} className="input-error-icon" />}
            </div>
            {errors.name && <span className="field-error-text">{errors.name}</span>}
          </div>

          {/* Категория */}
          <div className="m-form-group">
            <label>Категория</label>
            <select
              className="m-input"
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              <option value="Системный блок">Системный блок</option>
              <option value="Монитор">Монитор</option>
              <option value="Ноутбук">Ноутбук</option>
              <option value="Моноблок">Моноблок</option>
              <option value="Проектор">Проектор</option>
              <option value="Оргтехника">Оргтехника</option>
            </select>
          </div>

          {/* Дата покупки */}
          <div className="m-form-group">
            <label>Дата покупки</label>
            <input
              type="date"
              className={`m-input ${errors.purchase_date ? 'm-input-error' : ''}`}
              value={formData.purchase_date}
              onChange={(e) => handleChange('purchase_date', e.target.value)}
            />
            {errors.purchase_date && (
              <span className="field-error-text">{errors.purchase_date}</span>
            )}
          </div>

          {/* Стоимость */}
          <div className="m-form-group">
            <label>Стоимость (руб.)</label>
            <div className="input-icon-wrap">
              <input
                type="number"
                className={`m-input ${errors.cost ? 'm-input-error' : ''}`}
                placeholder="54000"
                value={formData.cost}
                onChange={(e) => handleChange('cost', e.target.value)}
              />
              {errors.cost && <AlertCircle size={16} className="input-error-icon" />}
            </div>
            {errors.cost && <span className="field-error-text">{errors.cost}</span>}
          </div>

          {/* Аудитория */}
          <div className="m-form-group">
            <label>Аудитория</label>
            <select
              className={`m-input ${errors.room_id ? 'm-input-error' : ''}`}
              value={formData.room_id}
              onChange={(e) => handleChange('room_id', e.target.value)}
            >
              <option value="">Выберите аудиторию</option>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  Ауд. {r.number} ({r.building})
                </option>
              ))}
            </select>
            {errors.room_id && <span className="field-error-text">{errors.room_id}</span>}
          </div>

          {/* Ответственное лицо */}
          <div className="m-form-group">
            <label>Ответственное лицо</label>
            <select
              className={`m-input ${errors.responsible_person_id ? 'm-input-error' : ''}`}
              value={formData.responsible_person_id}
              onChange={(e) => handleChange('responsible_person_id', e.target.value)}
            >
              <option value="">Выберите ответственного</option>
              {responsibles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.full_name}
                </option>
              ))}
            </select>
            {errors.responsible_person_id && (
              <span className="field-error-text">{errors.responsible_person_id}</span>
            )}
          </div>

          {/* Статус */}
          <div className="m-form-group">
            <label>Статус</label>
            <select
              className="m-input"
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
            >
              <option value="Исправна">Исправна</option>
              <option value="В ремонте">В ремонте</option>
              <option value="Списана">Списана</option>
            </select>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Отмена
          </button>
          <button type="submit" className="btn btn-primary">
            Сохранить
          </button>
        </div>
      </form>
    </Modal>
  );
}
