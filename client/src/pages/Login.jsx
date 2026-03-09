import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleOnSubmit = async (e) => {
        e.preventDefault()
        setError("")
        try {
            const result = await axios.post(
                "http://localhost:8000/auth/login",
                { email, password }
            )
            localStorage.setItem("token", result.data.token)
            console.log(result)
            navigate("/")
        } catch (err) {
            const errorMsg = err.response?.data?.error || err.message || "Login failed"
            setError(errorMsg)
            console.log("Login error:", errorMsg)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white">
            <form
                onSubmit={handleOnSubmit}
                className="bg-[#1e293b] p-8 rounded-xl w-96 flex flex-col gap-4 shadow-lg" >
                <h1 className="text-2xl font-semibold text-center">Login</h1>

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
                    <label htmlFor="email" className="text-sm text-gray-300">
                        Email
                    </label>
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
                    className="bg-white text-black py-2 rounded hover:bg-gray-200 transition">  Login
                </button>

                <br />
                <div className="text-center text-sm text-gray-400">
                    Not registered yet?{" "}
                    <Link to="/signup" className="text-white hover:underline">
                        Sign Up
                    </Link>
                </div>
            </form>
        </div>
    )
}

export default Login