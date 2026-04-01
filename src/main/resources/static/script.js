document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Prevent the form from actually submitting to a server
    event.preventDefault();

    // Get input values
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    
    // Error elements
    const emailError = document.getElementById('emailError');
    const passError = document.getElementById('passError');

    let isValid = true;

    // 1. Validate Email (Simple Regex)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        email.classList.add('invalid');
        emailError.style.display = 'block';
        isValid = false;
    } else {
        email.classList.remove('invalid');
        emailError.style.display = 'none';
    }

    // 2. Validate Password (Min length of 6)
    if (password.value.length < 6) {
        password.classList.add('invalid');
        passError.style.display = 'block';
        isValid = false;
    } else {
        password.classList.remove('invalid');
        passError.style.display = 'none';
    }

    // Final Action
    if (isValid) {
        alert("Login Successful!");
        // Here you would typically send data to your server via fetch()
    }
});