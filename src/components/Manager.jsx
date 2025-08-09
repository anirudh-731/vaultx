import React, { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
    const ref = useRef();
    const passwordref = useRef();
    const [form, setform] = useState({ site: "", username: "", password: "" });
    const [passwordsarray, setpasswordsarray] = useState([]);

    useEffect(() => {
        let passwords = localStorage.getItem("passwords");
        if (passwords) {
            setpasswordsarray(JSON.parse(passwords));
        }
    }, []);

    const showpassword = () => {
        if (ref.current.src.includes("icons/eyecross.png")) {
            ref.current.src = "icons/eye.png";
            passwordref.current.type = "password";
        } else {
            ref.current.src = "icons/eyecross.png";
            passwordref.current.type = "text";
        }
    };

    const savepassword = () => {
        if (form.site.length > 3 && form.username.length > 1 && form.password.length > 3) {
            const newEntry = { ...form, id: uuidv4() };
            const updatedPasswords = [...passwordsarray, newEntry];
            setpasswordsarray(updatedPasswords);
            localStorage.setItem("passwords", JSON.stringify(updatedPasswords));
            setform({ site: "", username: "", password: "" });

            toast('Password Saved Successfully!', {
                position: "top-right",
                autoClose: 2000,
                theme: "dark",
            });
        } else {
            toast('Error: Your password must contain at least 3 characters to ensure security!', {
                autoClose: 2000,
                theme: "dark",
            });
        }
    };

    const handleDelete = (id) => {
        const confirmDelete = confirm("Do you really want to delete the password?");
        if (confirmDelete) {
            const updated = passwordsarray.filter(item => item.id !== id);
            setpasswordsarray(updated);
            localStorage.setItem("passwords", JSON.stringify(updated));

            toast('Password Deleted!', {
                position: "top-right",
                autoClose: 2000,
                theme: "dark",
            });
        }
    };

    const handleEdit = (id) => {
        const selected = passwordsarray.find(item => item.id === id);
        setform(selected);
        const updated = passwordsarray.filter(item => item.id !== id);
        setpasswordsarray(updated);
        // localStorage.setItem("passwords", JSON.stringify(updated));
    };

    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value });
    };

    const copytext = (text) => {
        navigator.clipboard.writeText(text);
        toast('Copied to Clipboard!', {
            position: "top-right",
            autoClose: 2000,
            theme: "dark",
        });
    };

    return (
        <>
            <ToastContainer />

            <div className="absolute top-0 z-[-2] h-screen w-screen bg-green-50 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

            <div className="w-full max-w-[1011px] mx-auto min-h-screen px-6 md:px-20 md:min-h-[83.5vh] py-16 flex flex-col gap-6 flex-grow">
                <div className="titler text-center">
                    <h1 className="text-4xl font-bold">
                        Vault<span className="text-green-700">X</span>
                    </h1>
                    <p className="text-lg text-green-700">Your Custom Password Manager</p>
                </div>

                <div className="text-black flex flex-col gap-8 items-center w-full">
                    <input
                        onChange={handlechange}
                        value={form.site}
                        placeholder="Enter Website URL"
                        className="rounded-full border border-green-500 w-full px-4 py-1"
                        type="text"
                        name="site"
                        id="site"
                    />

                    <div className="flex flex-col md:flex-row w-full gap-6">
                        <input
                            onChange={handlechange}
                            value={form.username}
                            placeholder="Enter Username"
                            className="rounded-full border border-green-500 w-full px-4 py-1"
                            type="text"
                            name="username"
                            id="username"
                        />
                        <div className="relative w-full md:w-[49%]">
                            <input
                                ref={passwordref}
                                onChange={handlechange}
                                value={form.password}
                                placeholder="Enter Password"
                                className="rounded-full border border-green-500 w-full px-4 py-1"
                                type="password"
                                name="password"
                                id="password"
                            />
                            <span className="absolute right-[6px] top-[4px] cursor-pointer">
                                <img ref={ref} onClick={showpassword} className="p-1" width={27} src="icons/eye.png" alt="eye" />
                            </span>
                        </div>
                    </div>

                    <button
                        onClick={savepassword}
                        className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold transition-all duration-200 px-8 py-1 rounded-full"
                    >
                        <lord-icon src="https://cdn.lordicon.com/efxgwrkc.json" trigger="hover"></lord-icon>
                        Save
                    </button>
                </div>

                <div className="passwords w-full">
                    <h2 className="font-bold text-[18px] pb-3">Your Passwords</h2>

                    {passwordsarray.length === 0 && <div>No passwords to show</div>}

                    {passwordsarray.length > 0 && (
                        <div className="overflow-x-auto">
                            <table className="table-auto w-full rounded-md overflow-hidden mb-15">
                                <thead className="bg-green-800 text-white">
                                    <tr>
                                        <th className="py-2">Site</th>
                                        <th className="py-2">Username</th>
                                        <th className="py-2">Password</th>
                                        <th className="py-2">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-green-100 text-black">
                                    {passwordsarray.map((item) => (
                                        <tr className="mb-5" key={item.id}>
                                            <td className="text-center py-2 border border-white">
                                                <div className="flex justify-center items-center gap-1">
                                                    <a className="text-[15px]" href={item.site} target="_blank" rel="noreferrer">
                                                        {item.site}
                                                    </a>
                                                    <div className="size-7 cursor-pointer" onClick={() => copytext(item.site)}>
                                                        <lord-icon
                                                            style={{ "width": "23px", "height": "23px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover" >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="text-center py-2 border border-white">
                                                <div className="flex justify-center items-center gap-1">
                                                    <span className="text-[15px]">{item.username}</span>
                                                    <div className="size-7 cursor-pointer" onClick={() => copytext(item.username)}>
                                                        <lord-icon
                                                            style={{ "width": "23px", "height": "23px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover" >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="text-center py-2 border border-white">
                                                <div className="flex justify-center items-center gap-1">
                                                    <span className="text-[15px] [-webkit-text-security:disc]">{item.password}</span>
                                                    <div className="size-7 cursor-pointer" onClick={() => copytext(item.password)}>
                                                        <lord-icon
                                                            style={{ "width": "23px", "height": "23px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover" >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="text-center py-2 border border-white">
                                                <span className="mx-1 cursor-pointer" onClick={() => handleEdit(item.id)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/gwlusjdu.json"
                                                        trigger="hover"
                                                        style={{ "width": "23px", "height": "23px" }}>
                                                    </lord-icon>
                                                </span>
                                                <span className="mx-1 cursor-pointer" onClick={() => handleDelete(item.id)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/skkahier.json"
                                                        trigger="hover"
                                                        style={{ "width": "23px", "height": "23px" }}>
                                                    </lord-icon>
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Manager;
