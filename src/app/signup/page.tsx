"use client";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import axios from "axios";




export default function SignupPage() {
    const [user, setUser] = React.useState({
        username: "",
        email: "",
        password: "",
    });

    const onSignUp = async () => { }

    const router = useRouter();
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 >Signup</h1>
            <hr />
            <label htmlFor="username">Username</label>
            <input
                className="p-2 border rounded-lg "
                id="username"
                type="text"
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                placeholder="username"
            />
            <label htmlFor="email">Email</label>
            <input
                className="p-2 border rounded-lg "
                id="email"
                type="text"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                placeholder="email"
            />
            <label htmlFor="password">Password</label>
            <input
                className="p-2 border rounded-lg "
                id="password"
                type="password"
                value={user.password}

                onChange={(e) => setUser({ ...user, password: e.target.value })}
                placeholder="password"
            />
            <button
                className="p-2 bg-amber-950 text-white rounded-lg"
                onClick={onSignUp}
            >Signup</button>
            <Link href='/login' className="text-sm text-blue-500">Already have an account? Login</Link>


        </div>
    )
}