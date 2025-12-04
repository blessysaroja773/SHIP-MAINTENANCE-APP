let ships = [];
let isCreate = true;
let filteredShip;

async function fetchAllShips() {
    const response = await fetch('http://127.0.0.1:8000/api/ships', {
        method: 'GET',
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('access-token'),
            'Content-Type': 'application/json'
        }
    });
    ships = await response.json();
    const shipsTable = document.getElementById('ships-table');
    let shipsStr = '';
    ships.forEach((ship, index) => {
        shipsStr += `
            <tr>
                <td>${index + 1}</td>
                <td>${ship.name}</td>
                <td>${ship.imo_number}</td>
                <td>${ship.flag}</td>
                <td>${ship.status}</td>
                <td>${ship.created_at}</td>
                <td>${ship.updated_at}</td>
                <td>
                    <i class="fa-solid fa-pen-to-square text-primary me-2" onclick="editShip('${ship.id}')" data-bs-toggle="modal" data-bs-target="#addShipModal"></i>
                    <i class="fa-solid fa-trash text-danger me-2" data-bs-toggle="modal" data-bs-target="#deleteShipModal" style="cursor: pointer;" onclick="populateShipId('${ship.id}')"></i>
                    <i class="fa-solid fa-eye text-success" onclick="viewShip('${ship.id}')"></i>
                </td>
            </tr>
        
        `;
    });
    shipsTable.innerHTML = shipsStr;   
}
fetchAllShips();

async function addShip(event) {
    event.preventDefault();
    const requestBody = {
        name: document.getElementById('name').value,
        imo_number: document.getElementById('imo-number').value,
        flag: document.getElementById('flag').value,
        status: document.getElementById('status').value,
        user: localStorage.getItem('user-id')
    };
    const response = await fetch(`http://127.0.0.1:8000/api/ships/${isCreate ? 'create' : 'update/' + filteredShip.id}`, {
        method: isCreate ? 'POST' : 'PUT',
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('access-token'),
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
    });
    const parsedResponse = await response.json();
    console.log(parsedResponse);
    if (response.status === 201 || response.status === 200) {
        window.alert(`${isCreate ? 'Created' : 'Updated'} ship successfully`);
        document.getElementById('name').value = null;
        document.getElementById('imo-number').value = null;
        document.getElementById('flag').value = null;
        document.getElementById('status').value = null;
        
        // Get modal element
        const addShipModalEl = document.getElementById('addShipModal');

        // Create Bootstrap Modal instance
        const addShipModal = bootstrap.Modal.getOrCreateInstance(addShipModalEl);
        addShipModal.hide();

        fetchAllShips();
    }
}

let _shipId;

function populateShipId(shipId) {
    console.log(shipId);
    _shipId = shipId;
}

async function deleteShip(event) {
    event.preventDefault();
    const response = await fetch('http://127.0.0.1:8000/api/ships/delete/' + _shipId, {
        method: 'DELETE',
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('access-token'),
            'Content-Type': 'application/json'
        }
    });
    const parsedResponse = await response.json();
    console.log(parsedResponse);
    if (response.status === 200) {
        window.alert('Deleted the ship successfully');
        const deleteShipModalEl = document.getElementById('deleteShipModal');
        const deleteShipModal = bootstrap.Modal.getOrCreateInstance(deleteShipModalEl);
        deleteShipModal.hide();

        fetchAllShips();
    }

}

function logout() {
    localStorage.clear()
    window.alert('Logged out sucessfully');
    window.location.href = '../index.html';
}

function editShip(shipId) {
    isCreate = false;
    filteredShip = ships.find((ship) => ship.id == shipId);

    document.getElementById('add-ship-header').innerHTML = 'Edit Ship';

    document.getElementById('name').value = filteredShip.name;
    document.getElementById('imo-number').value = filteredShip.imo_number;
    document.getElementById('flag').value = filteredShip.flag;
    document.getElementById('status').value = filteredShip.status;

}

function openAddShip() {
    isCreate = true;
    document.getElementById('add-ship-header').innerHTML = 'Add Ship';
}

function viewShip(shipId) {
    window.location.href = './../views/view-ship.html?shipId=' + shipId;
}