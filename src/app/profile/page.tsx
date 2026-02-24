"use client";
import axios from "axios";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { get } from "http";

export default function ProfilePage() {
    const router = useRouter();
    const [data, setData] = useState("nothing");
    const logout = async () => {
        try {
            await axios.get("/api/users/logout");
            router.push("/login");
        } catch (error: any) {
            console.log("Logout error:", error);
            toast.error(error.message)
        }
    }

    const getUserDetails = async () => {
        const res = await axios.get("/api/users/me");
        console.log("User details:", res.data);
        setData(res.data.data._id);

    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 >Profile</h1>
            <hr />
            <p>Welcome to your profile page!</p>
            <h2>{data === "nothing" ? "Nothing" : <Link
                href={`/profile/${data}`}
                className="text-amber-950 font-bold"
            >{data}</Link>}</h2>
            <hr />
            <button
                onClick={logout}
                className="p-2 bg-amber-950 text-white rounded-lg mt-4">Logout</button>
            <button
                onClick={getUserDetails}
                className="p-2 bg-amber-950 text-white rounded-lg mt-4">Get User Details</button>
        </div>
    )
}