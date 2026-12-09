document.addEventListener('DOMContentLoaded', function () {
    const logoutButton = document.querySelector('.logout-btn');
    if (logoutButton) {
        logoutButton.addEventListener('click', function () {
            const confirmLogout = confirm("Are you sure you want to log out?");
            if (confirmLogout) {
                localStorage.removeItem("loggedInUserID");
                window.location.href = "login.html";
            }
        });
    }
});
