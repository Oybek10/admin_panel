window.logout = () => {
    localStorage.removeItem("user")
    setTimeout(() => {
        window.location.href = "login.html"
    }, 1200)
}