import {config} from 'dotenv' //dotenv is a zero-dependency module that loads environment variables from a .env file into process.env.

//This creates a dynamic path that follows this pattern: .env. + environment name + .local, process.env.NODE_ENV - Checks if an environment is already set, 'development' - Falls back to 'development' if no environment is specified
config({path: `.env.${process.env.NODE_ENV || 'development'}.local`})


export const {
    PORT,
    NODE_ENV,
    DB_URI,
    JWT_SECRET,
    JWT_EXPIRES_IN,
}=process.env