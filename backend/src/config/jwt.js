// Fallback secret for development if .env is not loaded
const JWT_SECRET = process.env.JWT_SECRET || '304fb4627337b8b1f38e2dcaafbd0ad973bcb429f02ab44971758b04d0db7fc9';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';

// Debug logging
console.log('JWT Config loaded:', {
    hasSecret: !!JWT_SECRET,
    secretLength: JWT_SECRET?.length,
    expiresIn: JWT_EXPIRE
});

export const jwtConfig = {
    secret: JWT_SECRET,
    expiresIn: JWT_EXPIRE
};
