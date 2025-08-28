import { getPosts as getPostsFromModel, 
    createPost as createPostFromModel,
    getPostsById as getPostsByIdFromModel,
    updatePost as updatePostInModel,
    deletePost as deletePostInModel } from '../models/postsModel.js';

const getPosts = async (req, res) => {
    try {
        const results = await getPostsFromModel();
        res.json(results);
    } catch (err) {
        console.error('Error fetching posts:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

const getPostsById = async (req, res) => {
    try {
        const postId = req.params.id;
        const result = await getPostsByIdFromModel(postId);
        if (!result) {
            return res.status(404).json({ error: 'Post not found' });
        }
        res.json(result);
    } catch (err) {
        console.error('Error fetching post by ID:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

const createPost = async (req, res) => {
    try {
        const newPost = req.body;
        const result = await createPostFromModel(newPost);
        res.status(201).json(result);
    } catch (err) {
        console.error('Error creating post:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

const updatePost = async (req, res) => {
    try {
        const postId = req.params.id;
        const updatedPost = req.body;
        const result = await updatePostInModel(postId, updatedPost);
        if (!result) {
            return res.status(404).json({ error: 'Post not found' });
        }
        res.json(result);
    } catch (err) {
        console.error('Error updating post:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

const deletePost = async (req, res) => {
    try {
        const postId = req.params.id;
        const result = await deletePostInModel(postId);
        if (!result) {
            return res.status(404).json({ error: 'Post not found' });
        }
        res.status(200).json({ message: 'Post deleted' });
    } catch (err) {
        console.error('Error deleting post:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export { getPosts, createPost, getPostsById, updatePost, deletePost };