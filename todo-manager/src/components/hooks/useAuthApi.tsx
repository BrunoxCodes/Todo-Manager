import { useState } from "react";

interface LoginProps {
    message: string
}

export default function useAuthApi() {
    const [loading, setLoading] = useState(false);

        const request = async (url: string, body: object ) => {
            setLoading(true);
            try {
                const response = await fetch(url,{
                    method: "POST",
                    headers: {
                        "Content-type": "application/json"
                    },
                    body: JSON.stringify(body)
                });
                if (!response.ok) {
                    const errorData = await response.json().catch(()=>({message: response.statusText}))
                    throw new Error(errorData.message || "An unexpected server error occurred")
                }
                const data: LoginProps = await response.json();
                return data;
            } catch (error) {
                console.log(error)
                throw error
            } finally {
                setLoading(false);
            }
        };

    const getUser = (username: string, password: string) =>
        request("http://localhost:3000/users", { username, password });

    const registerUser = (username: string, email: string, password: string) =>
        request("http://localhost:3000/register", { username, email, password });

    return { getUser, registerUser, loading };
}