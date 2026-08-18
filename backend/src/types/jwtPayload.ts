import type { Role } from "../types/role.js";

export interface JwtPayload {//actually jsonwebtoken has this type same name can extend
    //but here not an error as we havent imported it 
    username: String,
    roles: Role[],
    userId: number//or prisma id type
}
//hence we could've done -import jwt,{JwtPayload} from "jsonwebtoken"; & extend JwtPayload to custom
//no one except mw and controller can change req