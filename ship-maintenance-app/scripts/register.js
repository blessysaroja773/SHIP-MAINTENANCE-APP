async function register(event) {
    event.preventDefault();

    const requestBody = {
        first_name: document.getElementById('firstname').value,
        last_name: document.getElementById('lastname').value,
        email: document.getElementById('email').value,
        username: document.getElementById('username').value,
        password: document.getElementById('password').value,
        role: document.getElementById('role').value,
    };
    try {
        const response = await fetch('http://127.0.0.1:8000/api/users/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });
        const parsedResponse = await response.json();
        if (response.status === 400) {
            if (parsedResponse.error) {
                window.alert(parsedResponse.error);
            } else {
                window.alert('Failed to create an account.');
            }
        } else {
            window.alert('Registered user successfully');
        }
    } catch(error) {

    }
}