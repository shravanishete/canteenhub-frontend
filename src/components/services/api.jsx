const API = {
    login: async (email, password) => {
      // TODO: replace with → fetch("/api/auth/login", { method:"POST", body: JSON.stringify({email,password}) })
      if (email === "superadmin@gmail.com" && password === "Admin@123") {
        return { token: "mock_token", userId: "user_superadmin", roleName: "superadmin" };
      }
      throw new Error("Invalid email or password");
    },
  
    getUsers: async () => {
      // TODO: replace with → fetch("/api/users/", { headers: { Authorization: `Bearer ${token}` } })
      return [
        { userId: "u001", firstName: "Rahul",  lastName: "Sharma",  roleName: "admin",        email: "rahul@example.com",  phoneNo: "9876543210", recStartDate: "2025-01-10", recEndDate: null },
        { userId: "u002", firstName: "Priya",  lastName: "Patil",   roleName: "user",         email: "priya@example.com",  phoneNo: "9876500001", recStartDate: "2025-02-01", recEndDate: null },
        { userId: "u003", firstName: "Ravi",   lastName: "More",    roleName: "delivery_boy", email: "ravi@example.com",   phoneNo: "9876511111", recStartDate: "2025-01-05", recEndDate: null },
        { userId: "u004", firstName: "Sneha",  lastName: "Kulkarni",roleName: "user",         email: "sneha@example.com",  phoneNo: "9876522222", recStartDate: "2025-03-12", recEndDate: null },
        { userId: "u005", firstName: "Aakash", lastName: "Nair",    roleName: "admin",        email: "aakash@example.com", phoneNo: "9876533333", recStartDate: "2025-04-01", recEndDate: null },
        { userId: "u006", firstName: "Meera",  lastName: "Joshi",   roleName: "user",         email: "meera@example.com",  phoneNo: "9876544444", recStartDate: "2025-04-10", recEndDate: "2025-04-14" },
      ];
    },
  
    createUser: async (data) => {
      // TODO: replace with → fetch("/api/users/", { method:"POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(data) })
      return { ...data, userId: "u_new_" + Date.now(), recStartDate: new Date().toISOString().split("T")[0], recEndDate: null };
    },
  
    deleteUser: async (userId) => {
      // TODO: replace with → fetch(`/api/users/${userId}`, { method:"DELETE", headers: { Authorization: `Bearer ${token}` } })
      return { message: "User deactivated" };
    },
  };