// Add User functionality (Create Account)
document.getElementById('user-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const user = {
        name: document.getElementById('name').value,
        dob: document.getElementById('dob').value,
        city: document.getElementById('city').value,
        contact: document.getElementById('contact').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        password: document.getElementById('password').value,
        balance: parseFloat(document.getElementById('balance').value)
    };

    if (user.balance < 2000) {
        alert('Initial balance must be at least 2000');
        return;
    }

    user.accountNumber = generateAccountNumber();

    // Call backend API to add the user
    fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    })
    .then(response => response.json())
    .then(data => alert('Account created successfully!'))
    .catch(error => console.error('Error:', error));
});

// Login functionality
document.getElementById('login').addEventListener('submit', function(e) {
    e.preventDefault();

    const accountNumber = document.getElementById('login-account').value;
    const password = document.getElementById('login-password').value;

    // Call backend API to login
    fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountNumber, password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            document.getElementById('login-form').style.display = 'none';
            document.getElementById('dashboard').style.display = 'block';
            document.getElementById('user-name').innerText = data.user.name;
            document.getElementById('user-balance').innerText = data.user.balance;
        } else {
            alert('Invalid credentials!');
        }
    })
    .catch(error => console.error('Error:', error));
});

// Logout functionality
document.getElementById('logout').addEventListener('click', function() {
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
});

// Generate random 10-digit account number
function generateAccountNumber() {
    return Math.floor(1000000000 + Math.random() * 9000000000);
}
