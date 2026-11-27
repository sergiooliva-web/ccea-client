import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Monitor,
  Check,
  Wrench,
  Archive,
  Search,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import EquipmentFormModal from '../components/business/EquipmentFormModal';
import {
  getRooms,
  getResponsibles,
  getEquipmentList,
  createEquipment,
} from '../api/equipmentApi';

export default function EquipmentListPage() {
  const [rooms, setRooms] = useState([]);
  const [responsibles, setResponsibles] = useState([]);
  const [rows, setRows] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Приём данных при первой загрузке страницы
  useEffect(() => {
    const loadData = async () => {
      const [roomsRes, respRes, equipRes] = await Promise.all([
        getRooms(),
        getResponsibles(),
        getEquipmentList(),
      ]);

      setRooms(roomsRes);
      setResponsibles(respRes);
      setRows(equipRes);
    };

    loadData();
  }, []);

  const getStatusClass = (status) => {
    if (status === 'Исправна') return 'status-pill status-green';
    if (status === 'В ремонте') return 'status-pill status-orange';
    return 'status-pill status-gray';
  };

  // Отправка данных при сохранении новой техники
  const handleSaveEquipment = async (formData) => {
    // Ищем уже в состоянии rooms и responsibles, а не в сырых JSON
    const selectedRoom = rooms.find((r) => r.id === Number(formData.room_id));
    const selectedResp = responsibles.find(
      (p) => p.id === Number(formData.responsible_person_id)
    );

    const payload = {
      inv: formData.inventory_number,
      name: formData.name,
      specs: `Стоимость: ${Number(formData.cost).toLocaleString('ru-RU')} руб.`,
      category: formData.category,
      room: selectedRoom ? selectedRoom.number : '—',
      responsible: selectedResp ? selectedResp.full_name : '—',
      status: formData.status,
      date: new Date().toLocaleDateString('ru-RU'),
    };

    // Отправляем в API и добавляем вернувшийся объект в таблицу
    const savedRow = await createEquipment(payload);
    setRows((prev) => [savedRow, ...prev]);
    setIsModalOpen(false);
  };


  return (
    <div>
      {/* Хлебные крошки */}
      <div className="breadcrumbs">
        <span>Учет оборудования</span>
        <span className="crumb-sep">&gt;</span>
        <span className="crumb-current">Реестр техники</span>
      </div>

      {/* Заголовок страницы */}
      <div className="page-header">
        <div>
          <h1>Реестр компьютерной техники</h1>
          <p className="page-subtitle">Вся техника университета — в одном реестре</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} style={{ marginRight: '6px' }} />
          Добавить технику
        </button>
      </div>

      {/* 4 карточки сводки */}
      <div className="stats-grid">
        <div className="stat-card">
          <div>
            <div className="stat-label">Всего единиц</div>
            <div className="stat-value">15</div>
          </div>
          <div className="stat-icon-box icon-blue">
            <Monitor size={20} color="#2563eb" />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <div className="stat-label">Исправна</div>
            <div className="stat-value">11</div>
          </div>
          <div className="stat-icon-box icon-green">
            <Check size={20} color="#16a34a" />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <div className="stat-label">В ремонте</div>
            <div className="stat-value">3</div>
          </div>
          <div className="stat-icon-box icon-orange">
            <Wrench size={20} color="#d97706" />
          </div>
        </div>

        <div className="stat-card">
          <div>
            <div className="stat-label">Списана</div>
            <div className="stat-value">1</div>
          </div>
          <div className="stat-icon-box icon-gray">
            <Archive size={20} color="#64748b" />
          </div>
        </div>
      </div>

      {/* Панель поиска и фильтров */}
      <div className="filter-bar">
        <div className="search-input-wrap">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Поиск по инвентарному номеру или названию"
          />
        </div>

        <select className="filter-select">
          <option value="">Аудитория</option>
        </select>

        <select className="filter-select">
          <option value="">Статус</option>
        </select>

        <select className="filter-select">
          <option value="">Ответственный</option>
        </select>
      </div>

      {/* Таблица */}
      <div className="table-card">
        <div className="table-scroll">
          <table className="equipment-table">
            <thead>
              <tr>
                <th>
                  <span className="th-sort">
                    Инв. номер <ChevronDown size={14} />
                  </span>
                </th>
                <th>Наименование</th>
                <th>Категория</th>
                <th>Аудитория</th>
                <th>Ответственный</th>
                <th>Статус</th>
                <th>Дата проверки</th>
                <th style={{ textAlign: 'right' }}>Действия</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((item) => (
                <tr key={item.id}>
                  <td className="inv-cell">{item.inv}</td>
                  <td>
                    <Link to={`/equipment/${item.id}`} className="equip-title-link">
                      {item.name}
                    </Link>
                    <div className="equip-specs">{item.specs}</div>
                  </td>
                  <td className="text-muted">{item.category}</td>
                  <td>
                    <span className="room-badge">{item.room}</span>
                  </td>
                  <td className="text-muted">{item.responsible}</td>
                  <td>
                    <span className={getStatusClass(item.status)}>
                      <span className="status-dot" />
                      {item.status}
                    </span>
                  </td>
                  <td className="text-muted">{item.date}</td>
                  <td>
                    <div className="row-actions">
                      <Link
                        to={`/equipment/${item.id}`}
                        className="action-icon"
                        title="Просмотр / Редактировать"
                      >
                        <Eye size={16} />
                      </Link>
                      <button className="action-icon" title="Отправить в ремонт">
                        <Wrench size={16} />
                      </button>
                      <button className="action-icon" title="Удалить">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Подвал таблицы и пагинация */}
        <div className="table-footer">
          <div className="table-info">Показано 1–{rows.length} из 15</div>

          <div className="table-pagination-controls">
            <select className="page-size-select" defaultValue="5">
              <option value="5">По 5 на странице</option>
              <option value="10">По 10 на странице</option>
              <option value="20">По 20 на странице</option>
            </select>

            <div className="pagination-buttons">
              <button className="page-btn" disabled>
                <ChevronLeft size={16} />
              </button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn">3</button>
              <button className="page-btn">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Модальное окно добавления техники */}
      {isModalOpen && (
        <EquipmentFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveEquipment}
          rooms={rooms}
          responsibles={responsibles}
        />
      )}
    </div>
  );
}
