import 'dotenv/config';
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const getPosts = async () => {
    const [rows] = await pool.query('SELECT * FROM posts');
    return rows;
}

const getPostsById = async (id) => {
    const [rows] = await pool.query('SELECT * FROM posts WHERE id = ?', [id]);
    return rows[0];
}

const createPost = async (post) => {
    const [result] = await pool.query('INSERT INTO posts SET ?', post);
    return { id: result.insertId, ...post };
}

const updatePost = async (id, post) => {
    const [result] = await pool.query('UPDATE posts SET ? WHERE id = ?', [post, id]);
    return result.affectedRows > 0;
}

const deletePost = async (id) => {
    const [result] = await pool.query('DELETE FROM posts WHERE id = ?', [id]);
    return result.affectedRows > 0;
}

export { getPosts, createPost, getPostsById, updatePost, deletePost };