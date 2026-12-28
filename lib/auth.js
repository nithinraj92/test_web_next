import { SignJWT, jwtVerify } from 'jose';

// JWT Secret Key
const secretKey = new TextEncoder().encode(
  process.env.JWT_SECRET
);

// Create JWT Token
export async function createAdminToken(email) {

  const token = await new SignJWT({
    email: email,
    role: 'admin'
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1d')
    .sign(secretKey);

  return token;
}

// Verify JWT Token
export async function verifyAdminToken(token) {

  try {
    const { payload } = await jwtVerify(token, secretKey);

    return payload;

  } catch (error) {

    return null;

  }
}