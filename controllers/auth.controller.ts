import { verifyToken } from "@/lib/auth";
import { authenticateUser } from "@/lib/authMiddleware";
import { registerUser, loginUser, verifyOTP, resendOTP, forgotPassword, resetPassword } from "@/services/auth.service";
import { NextRequest, NextResponse } from "next/server";

export const register = async(req:NextRequest) => {
    try{
        const {name,email,password} = await req.json();
        const user = await registerUser(name,email,password)
        return NextResponse.json({
            success: true,
            message: "User Registered Successfully",
            user,
        },{status:201})
    } catch(error:any) {
        return NextResponse.json({
            success: false,
            message: error.message,
        },{status:400})
    }

};

export const login = async (req: NextRequest) => {
    try {
        const {email, password} = await req.json()
        const {user, token} = await loginUser(email, password, false)
        return NextResponse.json({
            success: true,
            message: "Login Successfull",
            user,
            token,
        }, {status: 200})
    } catch (err: any) {
        return NextResponse.json({
            success: false,
            message: err.message,
        }, {status: 400})
    }
}

export const verifyOTPController = async (req: NextRequest) => {
    try {
        const { email, otp } = await req.json();
        if (!email || !otp) {
            throw new Error("Email and OTP are required");
        }
        await verifyOTP(email, otp);
        return NextResponse.json(
            {
                success: true,
                message: "Email verified successfully",
            },{status: 200});
    } catch (err: any) {
        return NextResponse.json(
            {
                success: false,
                message: err.message,
            },{status: 400});
    }
};


export const resendOTPController = async (req: NextRequest) => {
    try {
        const { email } = await req.json();
        if (!email) {
            throw new Error("Email is required");
        }
        const response = await resendOTP(email);
        return NextResponse.json(
            {
                success: true,
                message: response.message,
            },{status: 200}
        );
    } catch (err: any) {
        return NextResponse.json(
            {
                success: false,
                message: err.message,
            },{status: 400}
        );
    }
};


export const forgotPasswordController = async (req: NextRequest) => {
    try {
        const {email} = await req.json()
        if (!email) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Email is required.",
                },
                {
                    status: 400,
                }
            );
        }
        const response = await forgotPassword(email)
        return NextResponse.json({
            success: true,
            message: response.message
        }, {status: 200})
    } catch (err: any ) {
        return NextResponse.json({
            success: false,
            message: err.message
        }, {status:400})
    }
}

export const resetPasswordController = async (req: NextRequest) => {
    try {
        const {token, password} = await req.json()
         if (!token || !password) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Token and password are required.",
                },
                {
                    status: 400,
                }
            );
        }
        const response = await resetPassword(token, password)
        return NextResponse.json({
            success: true,
            message: response.message
        }, {status: 200})
    } catch (err: any) {
        return NextResponse.json({
            success: false,
            message: err.message,
        }, {status:400})
    }
}

export const adminLogin = async (req: NextRequest) => {
  try {
    const { email, password } = await req.json();

    const { user, token } = await loginUser(
      email,
      password,
      true,
    );

    return NextResponse.json(
      {
        success: true,
        message: "Admin Login Successful",
        user,
        token,
      },
      { status: 200 },
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        message: err.message,
      },
      { status: 400 },
    );
  }
};