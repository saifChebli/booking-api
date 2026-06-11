export const env = {
    PORT : process.env.PORT || 5001,
    MONGO_URI : process.env.MONGO_URI,
    JWT_SECRET : process.env.JWT_SECRET,
    EMAIL_USER : process.env.EMAIL_USER,
    EMAIL_PASS : process.env.EMAIL_PASS,
    CLIENT_URL : process.env.CLIENT_URL,
    NODE_ENV : process.env.NODE_ENV
}