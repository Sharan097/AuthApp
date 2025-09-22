// For API we have to create route.js file
// we import both mongodb.js and user.js file.
// hash the password using bcrypt.

import { connectMongoDB } from "@/lib/mongodb";
import User from "@/models/user";
import { NextResponse } from "next/server";
import bcrypt from 'bcryptjs';


export async function POST(req) {
    try {
        const { name, email, password } = await req.json();                                      //Destructuring the req body to get name, email and password

        const hashedPassword= await bcrypt.hash(password, 10);
        await connectMongoDB();                                                                // import mongoDB
        await User.create({name, email, password: hashedPassword });                                             // import user.js

        return NextResponse.json({message : "User registered successfully"}, {status: 201});
    }

    catch (error) {
  console.error("Error in /api/register:", error);  // 👈 log actual error in terminal
  return NextResponse.json(
    { message: "Internal Server Error", error: error.message },
    { status: 500 }
  );
}
}
