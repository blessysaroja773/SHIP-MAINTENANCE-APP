function logout() {
    localStorage.clear()
    window.alert('Logged out sucessfully');
    window.location.href = '../index.html';
}

async function fetchAllNotifications() {
    const response = await fetch('http://127.0.0.1:8000/api/notifications', {
        method: 'GET',
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('access-token'),
            'Content-Type': 'application/json'
        }
    });
    const notifications = await response.json();
    const notificationsTable = document.getElementById('notifications-table');
    let notificationsStr = '';
    notifications.forEach((notification, index) => {
        notificationsStr += `
            <tr>
                <td>${index + 1}</td>
                <td>${notification.title}</td>
                <td>${notification.message}</td>
                <td>${getFormattedDate(notification.created_at)}</td>
                <td>${getFormattedDate(notification.updated_at)}</td>
            </tr>
        
        `;
    });
    notificationsTable.innerHTML = notificationsStr;   
}
fetchAllNotifications();

function getFormattedDate(date) {
    const dateObj = new Date(date);
    return `${dateObj.getDate()}/${dateObj.getMonth() + 1}/${dateObj.getFullYear()} ${dateObj.getHours()}:${dateObj.getMinutes()}`;
}