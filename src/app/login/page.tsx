"use client";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import axios from "axios";




export default function LoginPage() {
    const [user, setUser] = React.useState({
        email: "",
        password: "",
    });

    const onLogin = async () => { }

    const router = useRouter();
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 >Login</h1>
            <hr />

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
                onClick={onLogin}
            >Login</button>
            <Link href='/signup' className="text-sm text-blue-500">Don't have an account? Signup</Link>


        </div>
    )
}


