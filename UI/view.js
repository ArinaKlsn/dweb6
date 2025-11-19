class RoomView {
    constructor(containerId, roomManager) {
        this.container = document.getElementById(containerId);
        this.roomManager = roomManager;
        this.currentUser = null;
        this.currentPage = 1;
        this.itemsPerPage = 5;
        this.currentFilter = {};
    }

    _createRoomElement(room) {
        const roomElement = document.createElement('div');
        roomElement.className = 'list-item';
        roomElement.dataset.roomId = room.id;
        
        const statusClass = this._getStatusClass(room.status);
        const roomTypeText = this._getRoomTypeText(room.roomType);
        
        roomElement.innerHTML = `
            <span class="col-name">
                <strong>${room.roomNumber}</strong><br>
                <small>${room.description}</small>
            </span>
            <span class="col-info">
                Тип: ${roomTypeText}<br>
                Площадь: ${room.area} м²<br>
                Статус: <span class="status ${statusClass}">${this._getStatusText(room.status)}</span>
            </span>
            <span class="col-department">${room.department || 'Не закреплено'}</span>
            <div class="col-actions">
                ${this.currentUser ? `
                    <button class="btn-edit" onclick="roomView.editRoom('${room.id}')">Редактировать</button>
                    <button class="btn-delete" onclick="roomView.removeRoom('${room.id}')">Удалить</button>
                ` : 'Войдите для управления'}
            </div>
        `;
        
        return roomElement;
    }

    _getStatusClass(status) {
        const statusClasses = {
            'occupied': 'status-occupied',
            'free': 'status-free',
            'repair': 'status-repair'
        };
        return statusClasses[status] || 'status-unknown';
    }

    _getStatusText(status) {
        const statusTexts = {
            'occupied': 'Закреплено',
            'free': 'Свободно',
            'repair': 'В ремонте'
        };
        return statusTexts[status] || status;
    }

    _getRoomTypeText(roomType) {
        const typeTexts = {
            'office': 'Кабинет',
            'laboratory': 'Лаборатория',
            'storage': 'Склад',
            'workshop': 'Цех'
        };
        return typeTexts[roomType] || roomType;
    }

    _clearContainer() {
        const listItems = this.container.querySelector('.list-items');
        if (listItems) {
            listItems.innerHTML = '';
        }
    }

    displayRooms() {
        const skip = (this.currentPage - 1) * this.itemsPerPage;
        const rooms = this.roomManager.getRooms(skip, this.itemsPerPage, this.currentFilter);
        
        this._clearContainer();
        
        const listItems = this.container.querySelector('.list-items');
        if (!listItems) return;
        
        if (rooms.length === 0) {
            listItems.innerHTML = '<div class="list-item"><span>Помещения не найдены</span></div>';
        } else {
            rooms.forEach(room => {
                const roomElement = this._createRoomElement(room);
                listItems.appendChild(roomElement);
            });
        }
        
        this._updateUserInterface();
    }

    addRoom(roomData) {
        const newRoom = {
            id: Date.now().toString(),
            createdAt: new Date(),
            author: this.currentUser || 'Гость',
            photoLink: '',
            ...roomData
        };
        
        if (this.roomManager.addRoom(newRoom)) {
            this.displayRooms();
            console.log('Помещение успешно добавлено');
            return true;
        } else {
            console.error('Ошибка при добавлении помещения');
            return false;
        }
    }

    editRoom(roomId) {
        const room = this.roomManager.getRoom(roomId);
        if (!room) {
            console.error('Помещение не найдено');
            return;
        }
        
        const newDescription = prompt('Введите новое описание:', room.description);
        if (newDescription === null) return;
        
        const newArea = parseFloat(prompt('Введите новую площадь:', room.area));
        if (isNaN(newArea)) return;
        
        const newStatus = prompt('Введите новый статус (occupied/free/repair):', room.status);
        if (!newStatus) return;
        
        const updatedFields = {
            description: newDescription,
            area: newArea,
            status: newStatus
        };
        
        if (this.roomManager.editRoom(roomId, updatedFields)) {
            this.displayRooms();
            console.log('Помещение успешно обновлено');
        } else {
            console.error('Ошибка при обновлении помещения');
        }
    }

    removeRoom(roomId) {
        if (confirm('Вы уверены, что хотите удалить это помещение?')) {
            if (this.roomManager.removeRoom(roomId)) {
                this.displayRooms();
                console.log('Помещение успешно удалено');
            } else {
                console.error('Ошибка при удалении помещения');
            }
        }
    }

    applyFilter(filterConfig) {
        this.currentFilter = { ...this.currentFilter, ...filterConfig };
        this.currentPage = 1;
        this.displayRooms();
    }

    setUser(user) {
        this.currentUser = user;
        this._updateUserInterface();
        this.displayRooms();
        console.log(`Пользователь установлен: ${user}`);
    }

    logout() {
        this.currentUser = null;
        this._updateUserInterface();
        this.displayRooms();
        console.log('Пользователь вышел из системы');
    }

    _updateUserInterface() {
        const addButton = document.getElementById('add-room-btn');
        if (addButton) {
            addButton.style.display = this.currentUser ? 'inline-block' : 'none';
        }
    }
}