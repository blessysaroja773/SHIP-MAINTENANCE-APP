
console.log(window.location.search);

const urlParams = new URLSearchParams(window.location.search);
const shipId = urlParams.get('shipId');

let shipInfo;

(async () => {
    const response = await fetch('http://127.0.0.1:8000/api/ships/' + shipId, {
        method: 'GET',
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('access-token'),
        }
    });
    shipInfo = await response.json();

    document.getElementById('name').innerHTML = shipInfo.name;
    document.getElementById('imo-number').innerHTML = shipInfo.imo_number;
    document.getElementById('flag').innerHTML = shipInfo.flag;
    document.getElementById('status').innerHTML = shipInfo.status;
    document.getElementById('created-at').innerHTML = shipInfo.created_at;
    document.getElementById('updated-at').innerHTML = shipInfo.updated_at;
})();

function logout() {
    localStorage.clear()
    window.alert('Logged out sucessfully');
    window.location.href = '../index.html';
}

function toggleTab(selectedTab) {
    document.getElementById('view-information').classList.remove('active');
    document.getElementById('maintenance-history').classList.remove('active');
    document.getElementById('ship-components').classList.remove('active');
    
    document.getElementById(selectedTab).classList.add('active');

    switch(selectedTab) {
        case 'view-information': {
            document.getElementById('view-information-details').classList.remove('d-none');
            document.getElementById('maintenance-history-details').classList.add('d-none');
            document.getElementById('ship-components-details').classList.add('d-none');
            break;
        }
        case 'maintenance-history': {
            document.getElementById('view-information-details').classList.add('d-none');
            document.getElementById('maintenance-history-details').classList.remove('d-none');
            document.getElementById('ship-components-details').classList.add('d-none');
            break;
        }
        case 'ship-components': {
            document.getElementById('view-information-details').classList.add('d-none');
            document.getElementById('maintenance-history-details').classList.add('d-none');
            document.getElementById('ship-components-details').classList.remove('d-none');
            break;
        }
    }
}