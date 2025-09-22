// interconnected to Route.js(This code sends the user’s name, email, and password from the registration form to your backend /api/register route so that the server can save the new user.)
'use client';

import React from 'react'
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default  function RegisterForm() {
    
        const [name, setName] = useState("");
        const [email, setEmail] = useState("");
        const [password, setPassword] = useState("");
        const [error, setError] = useState("");

        const router = useRouter();

        const handleSubmit = async (e) => {
            e.preventDefault();                                                          //Page Reload prevention

            if(!name || !email || !password) {
                setError("All fields are required");
                return;
            }

            try {

                const resUserExits = await fetch("api/userExists", {                              // Prevent Duplicate Emails
                    method: "POST",        
                    header: {
                        'Content-Type' : 'application/json',
                    },
                    body : JSON.stringify({ email }),
                });

                const { user } = await resUserExits.json();
                if (user) {
                    setError("User already exists");
                    return;
                }

                const res = await fetch('api/register', {                                       // Sends a request from the frontend to your backend API route -> (/api/register) that is "route.js"
                    method : 'POST',
                    headers : {
                        'Content-Type' : 'application/json'                                  // Telling Server -> sending is in JSON format, not plain text.
                    },
                    body : JSON.stringify({
                        name, 
                        email, 
                        password
                        }),                                         //Converting JS object to JSON string
                    });

                    if (res.ok) {                                           // if all inputs are valid -> on clicking Register button -> after submitting form -> then RegisterForm gets reset.
                        const form = e.target;     
                        form.reset();
                        router.push("/");
                    }
                    else {
                        console.log("User Registration Failed");
                    }
                }

            catch (error) {
                console.log("Error during Registration", error);
            }
        };


  return (
    <div className='grid place-items-center h-screen'>
        <div className='shadow-lg p-5 rounded-lg border-t-4 border-green-400'>
            <h1 className='test-xl font-bold my-4'> Register</h1>

            <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
                <input 
                    onChange={(e) => setName(e.target.value)}
                    type='text' placeholder='Full Name'
                />

                <input 
                    onChange={(e) => setEmail(e.target.value)}
                    type='text' placeholder='Email'
                />

                <input 
                    onChange={(e) => setPassword(e.target.value)}
                    type='password' placeholder='Password'
                />

                <button className='bg-green-600 text-white font-bold cursor-pointer px-6 py-2 rounded-lg mt-3'>
                    Register
                </button>

            { error && (                                                                        //Runs only when error is true}
                <div className='bg-red-500 text-white w-fit text-sm py-1 px-3 rounded-md mt-2'>
                    {error}
                </div>
                )
            }

                <Link className='text-sm mt-3 text-right' href={'/'}>
                    Already have an account? <span className='underline'>Login</span>
                </Link>

            </form>
        </div>
     </div> 
  )
}
