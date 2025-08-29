import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from '../config/db.js';

class authController {

    //Register
    static async register(req, res) {
       try {
           const { username, email, password } = req.body;
           if (!username || !email || !password) {
               return res.status(400).json({ message: 'All fields are required' });
           }

           // Check if user exists
           const [existingUsers] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
           if (existingUsers.length > 0) {
               return res.status(409).json({ message: 'User already exists' });
           }

           const hashedPassword = await bcrypt.hash(password, 10);
           const [result] = await pool.execute('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, hashedPassword]);

           if (!result) {
               return res.status(500).json({ message: 'Failed to register user' });
           }

           res.status(201).json({ message: 'User registered successfully' });
       } catch (error) {
           console.error('Registration error:', error);
           res.status(500).json({ message: 'Internal server error' });
       }
   }

   //Login
   static async login(req, res) {
       try {
           const { email, password } = req.body;
           if (!email || !password) {
               return res.status(400).json({ message: 'All fields are required' });
           }

           const [users] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
           if (users.length === 0) {
               return res.status(401).json({ message: 'Invalid credentials' });
           }

           const user = users[0];
           const isPasswordValid = await bcrypt.compare(password, user.password);
           if (!isPasswordValid) {
               return res.status(401).json({ message: 'Invalid credentials' });
           }

           const jwtSecret = process.env.JWT_SECRET || 'fallback_secret_key_for_development';
           const token = jwt.sign({ id: user.id, email: user.email }, jwtSecret, { expiresIn: '1h' });
           res.json({ token });
       } catch (error) {
           console.error('Login error:', error);
           res.status(500).json({ message: 'Internal server error' });
       }
   }
}

export default authController;
