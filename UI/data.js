class RoomManager {
    constructor(rooms = []) {
        this._rooms = this._initializeData(rooms);
    }

    _initializeData(defaultData) {
        if (defaultData && defaultData.length > 0) {
            return defaultData;
        }
        
        return [
            {
                id: '1',
                description: 'Кабинет руководителя отдела кадров',
                createdAt: new Date('2024-01-15T10:00:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-01-101',
                roomType: 'office',
                area: 25.5,
                status: 'occupied',
                department: 'Отдел кадров'
            },
            {
                id: '2',
                description: 'Лаборатория для тестирования оборудования',
                createdAt: new Date('2024-01-16T14:30:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-02-201',
                roomType: 'laboratory',
                area: 45.0,
                status: 'occupied',
                department: 'IT отдел'
            },
            {
                id: '3',
                description: 'Складское помещение для хранения документов',
                createdAt: new Date('2024-01-17T09:15:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-03-305',
                roomType: 'storage',
                area: 30.0,
                status: 'free',
                department: 'Бухгалтерия'
            },
            {
                id: '4',
                description: 'Производственный цех №1',
                createdAt: new Date('2024-01-18T11:20:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '2-01-100',
                roomType: 'workshop',
                area: 120.5,
                status: 'occupied',
                department: 'Производственный отдел'
            },
            {
                id: '5',
                description: 'Конференц-зал для совещаний',
                createdAt: new Date('2024-01-19T16:45:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-01-105',
                roomType: 'conference',
                area: 60.0,
                status: 'occupied',
                department: 'Администрация'
            },
            {
                id: '6',
                description: 'Кабинет программиста',
                createdAt: new Date('2024-01-20T13:10:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-02-205',
                roomType: 'office',
                area: 18.0,
                status: 'occupied',
                department: 'IT отдел'
            },
            {
                id: '7',
                description: 'Столовая для сотрудников',
                createdAt: new Date('2024-01-21T12:00:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-04-401',
                roomType: 'kitchen',
                area: 85.0,
                status: 'occupied',
                department: 'Хозяйственный отдел'
            },
            {
                id: '8',
                description: 'Помещение под ремонт',
                createdAt: new Date('2024-01-22T08:30:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '2-02-210',
                roomType: 'workshop',
                area: 55.5,
                status: 'repair',
                department: ''
            },
            {
                id: '9',
                description: 'Архив документов',
                createdAt: new Date('2024-01-23T15:20:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-03-310',
                roomType: 'storage',
                area: 35.0,
                status: 'occupied',
                department: 'Бухгалтерия'
            },
            {
                id: '10',
                description: 'Кабинет начальника производства',
                createdAt: new Date('2024-01-24T10:45:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '2-01-115',
                roomType: 'office',
                area: 30.0,
                status: 'occupied',
                department: 'Производственный отдел'
            },
            {
                id: '11',
                description: 'Свободный кабинет',
                createdAt: new Date('2024-01-25T11:30:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-02-210',
                roomType: 'office',
                area: 22.0,
                status: 'free',
                department: ''
            },
            {
                id: '12',
                description: 'Исследовательская лаборатория',
                createdAt: new Date('2024-01-26T14:15:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-02-215',
                roomType: 'laboratory',
                area: 50.0,
                status: 'occupied',
                department: 'Научный отдел'
            },
            {
                id: '13',
                description: 'Склад материалов',
                createdAt: new Date('2024-01-27T09:40:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '2-03-315',
                roomType: 'storage',
                area: 75.0,
                status: 'occupied',
                department: 'Производственный отдел'
            },
            {
                id: '14',
                description: 'Переговорная комната',
                createdAt: new Date('2024-01-28T16:00:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-01-110',
                roomType: 'conference',
                area: 25.0,
                status: 'occupied',
                department: 'Администрация'
            },
            {
                id: '15',
                description: 'Кабинет бухгалтера',
                createdAt: new Date('2024-01-29T13:25:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-03-315',
                roomType: 'office',
                area: 20.0,
                status: 'occupied',
                department: 'Бухгалтерия'
            },
            {
                id: '16',
                description: 'Техническое помещение',
                createdAt: new Date('2024-01-30T08:50:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-04-410',
                roomType: 'technical',
                area: 15.0,
                status: 'occupied',
                department: 'IT отдел'
            },
            {
                id: '17',
                description: 'Свободная лаборатория',
                createdAt: new Date('2024-01-31T10:35:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-02-220',
                roomType: 'laboratory',
                area: 40.0,
                status: 'free',
                department: ''
            },
            {
                id: '18',
                description: 'Производственная линия',
                createdAt: new Date('2024-02-01T12:45:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '2-01-120',
                roomType: 'workshop',
                area: 200.0,
                status: 'occupied',
                department: 'Производственный отдел'
            },
            {
                id: '19',
                description: 'Кабинет отдела кадров',
                createdAt: new Date('2024-02-02T15:10:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '1-01-115',
                roomType: 'office',
                area: 28.0,
                status: 'occupied',
                department: 'Отдел кадров'
            },
            {
                id: '20',
                description: 'Ремонтная зона',
                createdAt: new Date('2024-02-03T11:55:00'),
                author: 'Администратор Системы',
                photoLink: '',
                roomNumber: '2-02-220',
                roomType: 'workshop',
                area: 65.0,
                status: 'repair',
                department: ''
            }
        ];
    }

    _validateRoom(room) {
        if (!room) return false;
        
        const requiredFields = ['id', 'description', 'createdAt', 'author', 'roomNumber', 'roomType', 'area', 'status'];
        
        for (let field of requiredFields) {
            if (!room.hasOwnProperty(field)) {
                console.error(`Missing required field: ${field}`);
                return false;
            }
        }
        
        if (typeof room.id !== 'string' || room.id.trim() === '') {
            console.error('Invalid id');
            return false;
        }
        
        if (typeof room.description !== 'string' || room.description.length > 200 || room.description.trim() === '') {
            console.error('Invalid description');
            return false;
        }
        
        if (!(room.createdAt instanceof Date) || isNaN(room.createdAt.getTime())) {
            console.error('Invalid createdAt');
            return false;
        }
        
        if (typeof room.author !== 'string' || room.author.trim() === '') {
            console.error('Invalid author');
            return false;
        }
        
        if (typeof room.roomNumber !== 'string' || room.roomNumber.trim() === '') {
            console.error('Invalid roomNumber');
            return false;
        }
        
        if (typeof room.area !== 'number' || room.area <= 0) {
            console.error('Invalid area');
            return false;
        }
        
        const validStatuses = ['occupied', 'free', 'repair'];
        if (!validStatuses.includes(room.status)) {
            console.error('Invalid status');
            return false;
        }
        
        return true;
    }

    getRooms(skip = 0, top = 10, filterConfig = {}) {
        let filteredRooms = [...this._rooms];
        
        if (filterConfig.author) {
            filteredRooms = filteredRooms.filter(room => 
                room.author.toLowerCase().includes(filterConfig.author.toLowerCase())
            );
        }
        
        if (filterConfig.roomType) {
            filteredRooms = filteredRooms.filter(room => 
                room.roomType === filterConfig.roomType
            );
        }
        
        if (filterConfig.status) {
            filteredRooms = filteredRooms.filter(room => 
                room.status === filterConfig.status
            );
        }
        
        if (filterConfig.department) {
            filteredRooms = filteredRooms.filter(room => 
                room.department && room.department.toLowerCase().includes(filterConfig.department.toLowerCase())
            );
        }
        
        if (filterConfig.minArea) {
            filteredRooms = filteredRooms.filter(room => room.area >= filterConfig.minArea);
        }
        
        if (filterConfig.maxArea) {
            filteredRooms = filteredRooms.filter(room => room.area <= filterConfig.maxArea);
        }
        
        filteredRooms.sort((a, b) => b.createdAt - a.createdAt);
        
        const startIndex = skip;
        const endIndex = startIndex + top;
        
        return filteredRooms.slice(startIndex, endIndex);
    }

    getRoom(id) {
        return this._rooms.find(room => room.id === id) || null;
    }

    addRoom(room) {
        if (!this._validateRoom(room)) {
            console.error('Invalid room data');
            return false;
        }
        
        if (this._rooms.some(existingRoom => existingRoom.id === room.id)) {
            console.error('Room with this id already exists');
            return false;
        }
        
        this._rooms.push(room);
        return true;
    }

    editRoom(id, updatedFields) {
        const roomIndex = this._rooms.findIndex(room => room.id === id);
        
        if (roomIndex === -1) {
            console.error('Room not found');
            return false;
        }
        
        const roomToUpdate = { ...this._rooms[roomIndex] };
        
        const allowedFields = ['description', 'photoLink', 'roomNumber', 'roomType', 'area', 'status', 'department'];
        
        for (let field in updatedFields) {
            if (allowedFields.includes(field)) {
                roomToUpdate[field] = updatedFields[field];
            }
        }
        
        if (!this._validateRoom(roomToUpdate)) {
            console.error('Invalid room data after update');
            return false;
        }
        
        this._rooms[roomIndex] = roomToUpdate;
        return true;
    }

    removeRoom(id) {
        const roomIndex = this._rooms.findIndex(room => room.id === id);
        
        if (roomIndex === -1) {
            console.error('Room not found');
            return false;
        }
        
        this._rooms.splice(roomIndex, 1);
        return true;
    }

    validateRoom(room) {
        return this._validateRoom(room);
    }

    addAll(rooms) {
        const invalidRooms = [];
        const addedRooms = [];
        
        for (let room of rooms) {
            if (this._validateRoom(room)) {
                this._rooms.push(room);
                addedRooms.push(room);
            } else {
                invalidRooms.push(room);
            }
        }
        
        return {
            added: addedRooms,
            invalid: invalidRooms
        };
    }

    clear() {
        this._rooms = [];
    }

    getAllRooms() {
        return [...this._rooms];
    }

    getRoomsCount() {
        return this._rooms.length;
    }
}