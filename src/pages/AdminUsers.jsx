import { useState, useEffect } from "react";
import { Trash2, Shield, User, Search, RefreshCw } from "lucide-react";
import { userAPI } from "../services/api";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [updatingUser, setUpdatingUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await userAPI.getAllUsers();
      setUsers(data);
      setError("");
    } catch (err) {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      setUpdatingUser(userId);
      await userAPI.updateUserRole(userId, newRole);
      alert("User role updated!");
      fetchUsers();
    } catch (err) {
      alert("Failed to update role");
    } finally {
      setUpdatingUser(null);
    }
  };

  const handleDelete = async (userId) => {
    if (!confirm("Delete this user? This action cannot be undone.")) return;

    try {
      await userAPI.deleteUser(userId);
      alert("User deleted!");
      fetchUsers();
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-amber-50">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 mx-auto mb-4 text-amber-700 animate-spin" />
          <p className="text-lg text-amber-800">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen p-6 bg-amber-50">
        <div className="max-w-md p-6 border-l-4 border-red-500 rounded-r-lg shadow-lg bg-red-50">
          <p className="text-lg font-medium text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="flex items-center gap-3 mb-2 text-4xl font-bold text-amber-900">
            <Shield className="w-10 h-10 text-amber-700" />
            Manage Users
          </h1>
          <p className="text-amber-800">Manage user roles and permissions</p>
        </div>

        {/* Search Bar */}
        <div className="p-4 mb-6 bg-white border shadow-sm rounded-xl border-slate-200">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute w-5 h-5 transform -translate-y-1/2 left-3 top-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-amber-700 outline-none transition-all"
              />
            </div>
            <button
              onClick={fetchUsers}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors shadow-sm hover:shadow"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-hidden bg-white border shadow-lg rounded-xl border-slate-200">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 text-sm font-semibold text-white bg-amber-800">
            <div className="col-span-3">Name</div>
            <div className="col-span-4">Email</div>
            <div className="col-span-2">Role</div>
            <div className="col-span-3 text-right">Actions</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-slate-200">
            {filteredUsers.length === 0 ? (
              <div className="px-6 py-12 text-center text-slate-500">
                <User className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                <p className="text-lg font-medium">No users found</p>
                <p className="text-sm">Try adjusting your search criteria</p>
              </div>
            ) : (
              filteredUsers.map((user) => (
                <div
                  key={user._id}
                  className="grid items-center grid-cols-12 gap-4 px-6 py-4 transition-colors hover:bg-slate-50"
                >
                  {/* Name */}
                  <div className="col-span-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 font-semibold text-white rounded-full shadow-sm bg-gradient-to-br from-amber-600 to-amber-700">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-slate-800">
                        {user.name}
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="col-span-4">
                    <span className="text-slate-600">{user.email}</span>
                  </div>

                  {/* Role Select */}
                  <div className="col-span-2">
                    <select
                      value={user.role}
                      onChange={(e) =>
                        handleRoleChange(user._id, e.target.value)
                      }
                      disabled={updatingUser === user._id}
                      className={`w-full px-3 py-2 border rounded-lg text-sm font-medium transition-all outline-none ${
                        user.role === "admin"
                          ? "bg-amber-50 border-amber-300 text-amber-800 focus:ring-2 focus:ring-amber-700"
                          : "bg-slate-50 border-slate-300 text-slate-700 focus:ring-2 focus:ring-amber-700"
                      } ${
                        updatingUser === user._id
                          ? "opacity-50 cursor-not-allowed"
                          : "cursor-pointer hover:border-amber-600"
                      }`}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end col-span-3 gap-2">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="flex items-center gap-2 px-4 py-2 text-red-600 transition-colors border border-red-200 rounded-lg shadow-sm bg-red-50 hover:bg-red-100 hover:border-red-300 hover:shadow"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Stats Footer */}
        <div className="grid grid-cols-1 gap-4 mt-6 md:grid-cols-3">
          <div className="p-4 bg-white border rounded-lg shadow-sm border-slate-200">
            <p className="mb-1 text-sm text-slate-600">Total Users</p>
            <p className="text-2xl font-bold text-slate-800">{users.length}</p>
          </div>
          <div className="p-4 bg-white border rounded-lg shadow-sm border-slate-200">
            <p className="mb-1 text-sm text-slate-600">Admins</p>
            <p className="text-2xl font-bold text-amber-700">
              {users.filter((u) => u.role === "admin").length}
            </p>
          </div>
          <div className="p-4 bg-white border rounded-lg shadow-sm border-slate-200">
            <p className="mb-1 text-sm text-slate-600">Regular Users</p>
            <p className="text-2xl font-bold text-amber-700">
              {users.filter((u) => u.role === "user").length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
