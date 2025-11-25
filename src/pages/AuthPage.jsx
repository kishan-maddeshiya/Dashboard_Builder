import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
    const { saveUser } = useAuth();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = () => {
        if (!fullName || !email) {
            alert("Please enter full name and email");
            return;
        }

        saveUser(fullName, email);  
        alert("User saved successfully!");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200 dark:bg-gray-800">
            <div className="bg-white dark:bg-gray-900 p-6 rounded shadow w-96">

                <h2 className="text-xl mb-4">Enter Your Details</h2>

                <input
                    className="w-full mb-3 p-2 border rounded dark:bg-gray-700 dark:text-white"
                    placeholder="Full Name"
                    onChange={(e) => setFullName(e.target.value)}
                />

                <input
                    className="w-full mb-3 p-2 border rounded dark:bg-gray-700 dark:text-white"
                    placeholder="Email ID"
                    type="email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button
                    className="w-full p-2 bg-blue-600 text-white rounded mb-2"
                    onClick={handleSubmit}
                >
                    Save Details
                </button>

            </div>
        </div>
    );
}
