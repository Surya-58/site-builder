import { NextFunction, Request, Response } from "express";
import { auth } from "../lib/auth.js";
import { fromNodeHeaders } from "better-auth/node";

export const protect = async(req: Request, res: Response, next: NextFunction) => {
    console.log("PROTECT MIDDLEWARE CALLED");
    try {
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers)
        })
        console.log("SESSION CHECK COMPLETED");

        if(!session || !session?.user){
            return res.status(401).json({ message: 'Unauthorized user'})
        }

        req.userId = session.user.id;
        console.log("USER AUTHENTICATED");

        next();
    } catch (error: any) {
        console.log("AUTH ERROR:",error);
        res.status(401).json({message: error.code || error.message})
    }
}