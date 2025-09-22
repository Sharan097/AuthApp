// Security purpose, once user logout from dashboard, user should directly return to Login Page using Middleware.

export  { default } from "next-auth/middleware";

export const config = { matcher: ["/dashboard"] };