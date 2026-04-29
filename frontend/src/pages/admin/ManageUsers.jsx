import { useEffect, useState } from "react";
import api from "../../api/axios";
import MotionButton from "../../components/MotionButton";
import { useToast } from "../../context/useToast";
import getApiError from "../../utils/getApiError";

const ManageUsers = () => {
    const { showToast } = useToast();
    const [users, setUsers] = useState([]);
    const [savingRoleId, setSavingRoleId] = useState(null);

    const fetchUsers = async () => {
        const { data } = await api.get("/users");
        setUsers(data);
    };

    useEffect(() => {
        const loadUsers = async () => {
            const { data } = await api.get("/users");
            setUsers(data);
        };

        loadUsers();
    }, []);

    const deleteUser = async (id) => {
        const confirmed = window.confirm("Delete this user account?");
        if (!confirmed) return;

        try {
            await api.delete(`/users/${id}`);
            fetchUsers();
            showToast({
                title: "User deleted",
                message: "The user account was removed.",
                type: "success"
            });
        } catch (error) {
            showToast({
                title: "Could not delete user",
                message: getApiError(error, "Please try again."),
                type: "error"
            });
        }
    };

    const updateRole = async (id, role) => {
        setSavingRoleId(id);
        try {
            await api.put(`/users/${id}/role`, { role });
            fetchUsers();
            showToast({
                title: "Role updated",
                message: "The user role was updated successfully.",
                type: "success"
            });
        } catch (error) {
            showToast({
                title: "Could not update role",
                message: getApiError(error, "Please try again."),
                type: "error"
            });
        } finally {
            setSavingRoleId(null);
        }
    };

    return (
        <section className="section">
            <div className="container">
                <h2>Manage Users</h2>
                <div className="admin-list-grid">
                    {users.map((user) => (
                        <div className="card management-card" key={user._id}>
                            <div className="card-body management-card-body">
                                <div className="management-summary">
                                    <h3>{user.name}</h3>
                                    <p className="meta-line">{user.email}</p>
                                    <div className="management-meta">
                                        <span className="pill">{user.role}</span>
                                    </div>
                                </div>
                                <div className="user-management-actions management-actions">
                                    <select
                                        value={user.role}
                                        onChange={(e) => updateRole(user._id, e.target.value)}
                                        disabled={savingRoleId === user._id}
                                    >
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                    <MotionButton className="btn small danger" onClick={() => deleteUser(user._id)}>
                                        Delete
                                    </MotionButton>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ManageUsers;
