if (!location.pathname.includes("login.html")) {
  if (sessionStorage.getItem("adminLoggedIn") !== "true") {
    const currentPage = location.pathname.split("/").pop() || "garlicstore.html";
    location.href = "login.html?next=" + encodeURIComponent(currentPage);
  }
}
function logoutAdmin(){
  sessionStorage.removeItem("adminLoggedIn");
  location.href = "login.html";
}
