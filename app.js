document.addEventListener('DOMContentLoaded', () => {
    const userForm = document.getElementById('userForm');
    const userList = document.getElementById('userList');

    // Fetch and display users on initial load
    fetchUsers();

    // Handle form submission to store new user info
    userForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Prevent default page reload
        
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');

        const userData = {
            name: nameInput.value,
            email: emailInput.value
        };

        try {
            // Send data to backend
            const response = await fetch('/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            if (response.ok) {
                // Clear the form fields
                nameInput.value = '';
                emailInput.value = '';
                
                // Refresh the displayed list of users
                fetchUsers();
            } else {
                console.error('Failed to add user. Server returned:', response.status);
                alert('Failed to add user. Please check your input.');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('An error occurred while submitting. Is the backend running?');
        }
    });

    // Function to fetch users from backend API
    async function fetchUsers() {
        try {
            const response = await fetch('/api/users');
            if (!response.ok) {
                throw new Error(\`HTTP error! status: \${response.status}\`);
            }
            
            const users = await response.json();
            displayUsers(users);
        } catch (error) {
            console.error('Error fetching users:', error);
            userList.innerHTML = '<p style="color: red;">Failed to load users.</p>';
        }
    }

    // Function to render users in the DOM
    function displayUsers(users) {
        // Clear current content
        userList.innerHTML = '';
        
        if (users.length === 0) {
            userList.innerHTML = '<p>No users stored yet.</p>';
            return;
        }

        // Create HTML elements for each user
        users.forEach(user => {
            const userDiv = document.createElement('div');
            userDiv.className = 'user-item';
            userDiv.innerHTML = \`
                <strong>Name:</strong> \${user.name} <br>
                <strong>Email:</strong> \${user.email}
            \`;
            userList.appendChild(userDiv);
        });
    }
});
