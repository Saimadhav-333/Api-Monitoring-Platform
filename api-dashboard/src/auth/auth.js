// src/auth/auth.js
export const auth = {
  saveAuth(token, role) {
    localStorage.setItem("token", token);
    localStorage.setItem("role", role);
  },
  
  getToken() {
    return localStorage.getItem("token");
  },
  
  getRole() {
    return localStorage.getItem("role");
  },
  
  isAuthenticated() {
    return !!this.getToken();
  },
  
  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  }
};