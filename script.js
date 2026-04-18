document.addEventListener('DOMContentLoaded', () => {
    const checkBtn = document.getElementById('checkBtn');
    const passwordInput = document.getElementById('password');
    const userIdInput = document.getElementById('userId');
    const resultMessage = document.getElementById('resultMessage');
    
    const reqCap = document.getElementById('req-cap');
    const reqSmall = document.getElementById('req-small');
    const reqSpec = document.getElementById('req-spec');

    // Patterns
    const capRegex = /[A-Z]/;
    const smallRegex = /[a-z]/;
    // Special character matching. A broad pattern:
    const specRegex = /[!@#$%^&*()_+{}\[\]:;"'<>,.?~`\\|/=-]/;

    checkBtn.addEventListener('click', () => {
        const password = passwordInput.value;
        const userId = userIdInput.value.trim();

        if (!userId) {
            resultMessage.textContent = 'Please enter a User ID.';
            resultMessage.className = 'result-message show error';
            return;
        }

        if (!password) {
            resultMessage.textContent = 'Please enter a Password.';
            resultMessage.className = 'result-message show error';
            return;
        }

        let isStrong = true;

        // Check Uppercase
        if (capRegex.test(password)) {
            reqCap.className = 'met';
        } else {
            reqCap.className = 'error';
            isStrong = false;
        }

        // Check Lowercase
        if (smallRegex.test(password)) {
            reqSmall.className = 'met';
        } else {
            reqSmall.className = 'error';
            isStrong = false;
        }

        // Check Special Characters
        if (specRegex.test(password)) {
            reqSpec.className = 'met';
        } else {
            reqSpec.className = 'error';
            isStrong = false;
        }

        // Display final result
        if (isStrong) {
            resultMessage.textContent = 'Password is strong and meets all requirements!';
            resultMessage.className = 'result-message show success';
        } else {
            resultMessage.textContent = 'Password is weak. Please meet the requirements above.';
            resultMessage.className = 'result-message show error';
        }
    });

    // Optional: Real-time feedback visual reset
    passwordInput.addEventListener('input', () => {
        reqCap.className = 'unmet';
        reqSmall.className = 'unmet';
        reqSpec.className = 'unmet';
        resultMessage.className = 'result-message';
    });
});
