const form = document.getElementById('loginForm');
const errorMsg = document.getElementById('errorMsg');

form.addEventListener('submit', function(event) {
event.preventDefault();
const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;

      // Simple validation (replace with real authentication later)
          if(username === "Tygadude" && password === "3978") {
        // Redirect immediately without showing alert
        window.location.href="login.css"
      } else {
        // Show error message
        errorMsg.style.display = "block";
      }
    });
      