(function () {
    const currentUser = localStorage.getItem('currentUser');
    const isAuthPage = window.location.pathname.includes('auth.html');

    if (!currentUser && !isAuthPage) {
        window.location.href = 'auth.html';
    }

    // Export logout function globally
    window.logout = function () {
        localStorage.removeItem('currentUser');
        window.location.href = 'auth.html';
    };
})();
