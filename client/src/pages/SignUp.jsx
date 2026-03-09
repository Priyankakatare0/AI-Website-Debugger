import React, { useState } from 'react'
import axios from 'axios'
import {Link, useNavigate } from 'react-router-dom'

const SignUp = () => {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleOnSubmit = async (e) => {
        e.preventDefault()
        setError("")
        try {
            const result = await axios.post(
                "http://localhost:8000/auth/signup",
                { username, email, password }
            )
            console.log(result)
            navigate("/login")
        } catch (err) {
            const errorMsg = err.response?.data?.error || err.message || "Signup failed"
            setError(errorMsg)
            console.log("Signup error:", errorMsg)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center  text-white">
            <form
                onSubmit={handleOnSubmit}
                className="bg-[#222222] p-8 rounded-xl w-96 flex flex-col gap-4 shadow-lg">
                <h1 className="text-2xl font-semibold text-center">Sign Up</h1>

                {error && (
                    <div style={{
                        padding: '10px',
                        background: '#fee',
                        border: '1px solid #fcc',
                        borderRadius: '6px',
                        color: '#c00',
                        fontSize: '0.9rem'
                    }}>
                        {error}
                    </div>
                )}

                <div className="flex flex-col gap-1">
                    <label htmlFor="username" className="text-sm text-gray-300">Username</label>
                    <input
                        id="username"
                        type="text"
                        name="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter Username"
                        className="bg-[#0f172a] border border-gray-700 p-2 rounded focus:outline-none focus:border-gray-500" />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="email" className="text-sm text-gray-300">Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter Email"
                        className="bg-[#0f172a] border border-gray-700 p-2 rounded focus:outline-none focus:border-gray-500" />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="password" className="text-sm text-gray-300">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter Password"
                        className="bg-[#0f172a] border border-gray-700 p-2 rounded focus:outline-none focus:border-gray-500" />
                </div>

                <button
                    type="submit"
                    className="bg-white text-black py-2 rounded hover:bg-gray-200 transition" >
                    Sign Up
                </button>
                <div className="text-center text-sm text-gray-400">
                    Already registered?{" "}
                    <Link to="/login" className="text-white hover:underline">
                        Login
                    </Link>
                </div>
            </form>
        </div>
    )
}

export default SignUp