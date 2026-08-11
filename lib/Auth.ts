import User from "@/models/User";
import bcrypt from "bcrypt";

import jwt from "jsonwebtoken";
import { cookies, headers } from "next/headers";


export async function Signup(
  name: string | undefined,
  email: string | undefined,
  password: string | undefined,
) {
  const error: {
    name?: string;
    email?: string;
    password?: string;
  } = {};
  if (!name) {
    error.name = "The name is required field";
  }
  if (!email) {
    error.email = "The email is required field";
  }

  if (!password) {
    error.password = "The password is required field";
  }
  if (error.name || error.email || error.password) {
    return {
      success: false,
      errors: error,
    };
  }

  const user = await User.findOne({ email: email });
  if (user) {
    error.email = "The entered email already exists.";
    return {
      success: false,
      errors: error,
    };
  }
  let hashed;
  if (password) {
    hashed = await bcrypt.hash(password, 10);
  }

  await User.create({
    name: name,
    email: email,
    password: hashed,
    role: "admin",
  });

  return {
    success: true,
    message: "User created succesfully",
  };
}

export async function Login(
  email: string | undefined,
  password: string | undefined,
) {
  const error: {
    email?: string;
    password?: string;
  } = {};

  if (!email) {
    error.email = "The email is required for login";
  }
  if (!password) {
    error.password = "The password is required for login";
  }
  if (!email || !password) {
    return {
      success: false,
      user: null,
      errors: error,
    };
  }
  const user = await User.findOne({ email: email });
  if (!user) {
    error.email = "Entered email does not exist please try to signup";
    return {
      success: false,
      user: null,
      errors: error,
    };
  }

  const same = await bcrypt.compare(password, user.password);

  if (!same) {
    error.password = "Please enter a valid password.";
    return {
      success: false,
      errors: error,
      user: null,
    };
  }
  const secret: string = process.env.JWT_SECRET!;

  const token = jwt.sign(
    {
      role: user.role,
      id: user._id.toString(),
    },
    secret,
    {
      expiresIn: "365d",
    },
  );

  console.log("TOKEN BEFORE COOKIE:", token);
  console.log("TOKEN TYPE:", typeof token);
  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return {
    success: true,
    user: {
      role: user.role,
      id: user._id,
    },
    message: "Login Successfull!!",
  };
}

export async function requireRole(...roles: string[]) {
  const headerList = await headers();
  const role = headerList.get("x-user-role")!;
  const id = headerList.get("x-user-id");

  if (!id || !role) {
    throw new Error("Please login first");
  }

  if (!roles.includes(role)) {
    throw new Error(`Role ${role} is not allowed to perform this operation.`);
  }
  return {
    id: id,
    role,
  };
}
