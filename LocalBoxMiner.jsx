import React, { useEffect, useState } from "react";
import {
    ClipboardList,
    Mail,
    Settings,
    UserPen,
    Pencil,
    Trash2,
    User,
    UserPlus
} from "lucide-react";

const LocalBoxMiner = () => {
    const [state, setState] = useState({ name: "", email: "" });
    const [data, setData] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    useEffect(() => {
        const local = JSON.parse(localStorage.getItem("cleanUsers"));
        const session = JSON.parse(sessionStorage.getItem("cleanUsers"));
        setData(local || session || []);
    }, []);

    useEffect(() => {
        localStorage.setItem("cleanUsers", JSON.stringify(data));
        sessionStorage.setItem("cleanUsers", JSON.stringify(data));
    }, [data]);

    function handleChange(e) {
        setState({ ...state, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!state.name || !state.email) return;

        if (editIndex !== null) {
            setData(
                data.map(function (item, i) {
                    return i === editIndex ? state : item;
                })
            );
            setEditIndex(null);
        } else {
            setData([...data, state]);
        }

        setState({ name: "", email: "" });
    }

    function handleEdit(index) {
        setState(data[index]);
        setEditIndex(index);
    }

    function handleDelete(index) {
        setData(
            data.filter(function (_, i) {
                return i !== index;
            })
        );
    }

    return (
        <div
            className="container-fluid py-5"
            style={{ backgroundColor: "#f5f7fa", minHeight: "100vh" }}
        >
            <div className="container">
                <h2 className="fw-bold mb-5" style={{ color: "#0a2540" }}>
                    User Management
                </h2>

                <div className="row g-5 align-items-start">
                    <div className="col-md-4">
                        <div
                            className="p-4 rounded-4 bg-white"
                            style={{ borderLeft: "5px solid #0a2540" }}
                        >
                            <h5 className="fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: "#0a2540" }}>
                                {editIndex !== null ? (
                                    <>
                                        <UserPen size={20} /> Edit User
                                    </>
                                ) : (
                                    <>
                                        <UserPlus size={20} /> Add User
                                    </>
                                )}
                            </h5>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={state.name}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Enter name"
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label small fw-semibold">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={state.email}
                                        onChange={handleChange}
                                        className="form-control"
                                        placeholder="Enter email"
                                    />
                                </div>

                                <button
                                    className="btn w-100 text-white"
                                    style={{ backgroundColor: "#0a2540" }}
                                >
                                    {editIndex !== null ? "Update User" : "Add User"}
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="col-md-8 ">
                        <div className="bg-white rounded-4 shadow-sm">
                            <div className="p-4 border-bottom d-flex align-items-center gap-2">
                                <ClipboardList size={20} color="#0a2540" />
                                <h5 className="fw-bold mb-0" style={{ color: "#0a2540" }}>
                                    User List
                                </h5>
                            </div>

                            <table className="table mb-0 align-middle ">
                                <thead >
                                    <tr>
                                        <th className="px-4" style={{ backgroundColor: '#0a2540', color: 'white' }}>
                                            <User size={16} className="me-1" />
                                            Name
                                        </th>
                                        <th className="px-4" style={{ backgroundColor: '#0a2540', color: 'white' }}>
                                            <Mail size={16} className="me-1" />
                                            Email
                                        </th>
                                        <th className="text-end px-4" style={{ backgroundColor: '#0a2540', color: 'white' }}>
                                            <Settings size={16} className="me-1" />
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {data.map(function (item, index) {
                                        return (
                                            <tr key={index}>
                                                <td className="fw-semibold px-4">{item.name}</td>
                                                <td className="text-muted px-4">{item.email}</td>
                                                <td className="text-end px-4">
                                                    <button
                                                        className="btn btn-sm me-2"
                                                        style={{
                                                            border: "1px solid #0a2540",
                                                            color: "#0a2540",
                                                        }}
                                                        onClick={() => handleEdit(index)}
                                                    >
                                                        <Pencil size={16} />
                                                    </button>

                                                    <button
                                                        className="btn btn-sm text-white"
                                                        style={{ backgroundColor: "#0a2540" }}
                                                        onClick={() => handleDelete(index)}
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}

                                    {data.length === 0 && (
                                        <tr>
                                            <td colSpan="3" className="text-center text-muted py-4">
                                                No users added yet
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LocalBoxMiner;
