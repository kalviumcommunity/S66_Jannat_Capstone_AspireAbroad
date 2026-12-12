require('dotenv').config();

console.log('URL:', process.env.URL);
console.log('PORT:', process.env.PORT);
console.log('JWT_SECRET:', process.env.JWT_SECRET);
console.log('PASSWORD:', process.env.PASSWORD);
console.log('All env vars:', Object.keys(process.env).filter(key => ['URL', 'PORT', 'JWT_SECRET', 'PASSWORD'].includes(key)));
