import roomsData from '../data/rooms.json';
import responsiblesData from '../data/responsibles.json';
import equipmentData from '../data/equipment.json';

// Имитация GET-запросов к серверу
export const getRooms = async () => {
  return roomsData;
};

export const getResponsibles = async () => {
  return responsiblesData;
};

export const getEquipmentList = async () => {
  return equipmentData;
};

// Имитация POST-запроса на добавление новой техники
export const createEquipment = async (newItem) => {
  return {
    ...newItem,
    id: Date.now(), // Позже этот id вернёт база данных на сервере
  };
};
