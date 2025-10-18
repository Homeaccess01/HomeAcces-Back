import dotenv from 'dotenv';

dotenv.config();

export default {
    app:{
        port:process.env.PORT || 4000,
    },

    jwt:{
        secret: process.env.JWT_SECRET || 'secretnote',
        expiration: process.env.JWT_EXPIRATION || '7d',
        passwordExpiration: process.env.JWT_PASSWORDEXPIRATION || '15min',
        cookie_expires: process.env.JWT_COOKIE_EXPIRES || 1,
        dbAuthExpiration: process.env.JWT_AUTHEXPIRATION ||'15min'
    },

    mongodb:{
        host : process.env.MONGODB_HOST || 'localhost',
        port : process.env.MONGODB_PORT || 27017,
        database : process.env.MONGODB_DB || 'condo_management',
        user : process.env.MONGODB_USER || 'homeaccesssec2025',
        password : process.env.MONGODB_PASSWORD || 't9ovNhiIsjNw8YVm',
    },
    
    email:{
        user: process.env.EMAIL_USER || "",
        host: process.env.EMAIL_HOST || "",
        port: process.env.EMAIL_PORT || 465,
        secure: process.env.EMAIL_SECURE || false, // Use `true` for port 465, `false` for all other ports
        auth: {
          user:process.env.EMAIL_AUTH_USER || "",
          pass:process.env.EMAIL_AUTH_PASSWORD || "",
        }
    },

    sms:{
        account_sid: process.env.TWILIO_ACCOUNT_SID || '',
        account_auth: process.env.TWILIO_ACCOUNT_AUTH || ''
    }
}