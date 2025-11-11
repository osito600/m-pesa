import { Router, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { query } from './db'; // We will use this later

const router = Router();

router.post('/register', async (req: Request, res: Response) => {
  const { fullName, email, password, phoneNumber, role } = req.body;

  // 1. Basic Validation
  if (!fullName || !email || !password || !phoneNumber || !role) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (role !== 'INVESTOR' && role !== 'BUSINESS_OWNER') {
    return res.status(400).json({ message: 'Invalid role specified' });
  }

  try {
    // 1. Check if user already exists
    const existingUser = await query('SELECT * FROM users WHERE email = $1 OR phone_number = $2', [email, phoneNumber]);
    if (existingUser.rows.length > 0) {
      return res.status(409).json({ message: 'User with this email or phone number already exists' });
    }

    // 2. Hash the password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // 3. Save the user and create a wallet in a transaction
    try {
      await query('BEGIN');

      // Insert user and get back the new user's data
      const newUserQuery = 'INSERT INTO users(full_name, email, password_hash, phone_number, role) VALUES($1, $2, $3, $4, $5) RETURNING id, full_name, email, phone_number, role';
      const newUserResult = await query(newUserQuery, [fullName, email, passwordHash, phoneNumber, role]);
      const newUser = newUserResult.rows[0];

      // Create a wallet for the new user
      const walletQuery = 'INSERT INTO wallets(user_id) VALUES($1)';
      await query(walletQuery, [newUser.id]);

      await query('COMMIT');

      // 4. Return a success response with the new user data
      res.status(201).json({
        message: 'User registered successfully!',
        user: newUser
      });

    } catch (transactionError) {
      await query('ROLLBACK');
      throw transactionError; // Re-throw to be caught by the outer catch block
    }

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;

router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    // 1. Find the user by email
    const userResult = await query('SELECT * FROM users WHERE email = $1', [email]);
    if (userResult.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' }); // User not found
    }
    const user = userResult.rows[0];

    // 2. Compare the provided password with the stored hash
    const isPasswordCorrect = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: 'Invalid credentials' }); // Password incorrect
    }

    // 3. Generate a JSON Web Token (JWT)
    // IMPORTANT: Use a strong, secret key from environment variables in a real app
    const jwtSecret = process.env.JWT_SECRET || 'YOUR_SUPER_SECRET_KEY';
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      jwtSecret,
      { expiresIn: '24h' } // Token expires in 24 hours
    );

    // 4. Send the token and user info back to the client
    res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

