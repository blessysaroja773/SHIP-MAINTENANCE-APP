async function loginUser(event) {
    event.preventDefault();
    const requestBody = {
        username: document.getElementById('username').value,
        password: document.getElementById('password').value
    };
    try {
        const response = await fetch('http://127.0.0.1:8000/api/users/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });
        const parsedResponse = await response.json();
        if (parsedResponse.access !== undefined) {
            localStorage.setItem('access-token', parsedResponse.access);
            localStorage.setItem('user-id', parsedResponse.user_id);
            window.alert('Logged user successfully');
            window.location.href = './../views/list-ships.html';
        } else {
            window.alert('Incorrect username or password');
        }
    } catch(error) {
        console.log(error);
    }
}