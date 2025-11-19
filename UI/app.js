const roomManager = new RoomManager();
const roomView = new RoomView('rooms-content', roomManager);

window.roomApp = {
    addRoom: function(roomData) {
        return roomView.addRoom(roomData);
    },
    
    editRoom: function(id, updates) {
        return roomManager.editRoom(id, updates);
    },
    
    removeRoom: function(id) {
        return roomView.removeRoom(id);
    },
    
    getRoom: function(id) {
        return roomManager.getRoom(id);
    },
    
    getRooms: function(skip = 0, top = 10, filter = {}) {
        return roomManager.getRooms(skip, top, filter);
    },
    
    applyFilter: function(filterConfig) {
        roomView.applyFilter(filterConfig);
    },
    
    setUser: function(username) {
        roomView.setUser(username);
    },
    
    logout: function() {
        roomView.logout();
    },
    
    getStats: function() {
        const rooms = roomManager.getAllRooms();
        return {
            total: rooms.length,
            occupied: rooms.filter(r => r.status === 'occupied').length,
            free: rooms.filter(r => r.status === 'free').length,
            repair: rooms.filter(r => r.status === 'repair').length
        };
    }
};

document.addEventListener('DOMContentLoaded', function() {
    roomView.displayRooms();
    
    const searchInput = document.getElementById('search-rooms');
    const filterType = document.getElementById('filter-room-type');
    const filterStatus = document.getElementById('filter-status');
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            roomView.applyFilter({ author: e.target.value });
        });
    }
    
    if (filterType) {
        filterType.addEventListener('change', function(e) {
            roomView.applyFilter({ roomType: e.target.value });
        });
    }
    
    if (filterStatus) {
        filterStatus.addEventListener('change', function(e) {
            roomView.applyFilter({ status: e.target.value });
        });
    }
    
    console.log('Room Management System initialized');
    console.log('Используйте roomApp в консоли для тестирования');
});