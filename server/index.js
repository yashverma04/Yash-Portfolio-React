require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cloudinary = require('cloudinary').v2;

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/yash_portfolio')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('DB Connection Error:', err));

// Project Schema
const projectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, default: 'Web Design' },
    introHeading: { type: String },
    description: { type: String },
    subDescription: { type: String },
    features: [String],
    role: { type: String },
    tools: { type: String },
    timeline: { type: String },
    designSystem: {
        font: String,
        colors: [String]
    },
    imageUrl: { type: String, required: true }, // Main thumbnail
    dashboardImage: { type: String },
    mobileImage1: { type: String },
    mobileImage2: { type: String },
    mobileImage3: { type: String },
    isDynamic: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

const Project = mongoose.model('Project', projectSchema);

// Auth Middleware
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'yash_secret_key');
        req.user = decoded;
        next();
    } catch (e) {
        res.status(400).json({ message: 'Token is not valid' });
    }
};

// Admin Login Route
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    // Default Admin (You can change this)
    const adminUsername = 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'yash123';

    if (username === adminUsername && password === adminPassword) {
        const token = jwt.sign({ id: 'admin' }, process.env.JWT_SECRET || 'yash_secret_key', { expiresIn: '1d' });
        res.json({ token });
    } else {
        res.status(400).json({ message: 'Invalid Credentials' });
    }
});

// Image Upload Setup (Multer)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// API Routes
app.get('/api/projects', async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Multi-upload setup
const projectUpload = upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'dashboardImage', maxCount: 1 },
    { name: 'mobileImage1', maxCount: 1 },
    { name: 'mobileImage2', maxCount: 1 },
    { name: 'mobileImage3', maxCount: 1 }
]);

app.post('/api/projects', auth, projectUpload, async (req, res) => {
    try {
        const {
            title, category, introHeading, description, subDescription,
            features, role, tools, timeline, designFont, designColors
        } = req.body;

        const files = req.files;

        // Helper to upload to Cloudinary
        const uploadToCloudinary = async (file) => {
            if (!file) return '';
            // If Cloudinary is not configured, fallback to local
            if (!process.env.CLOUDINARY_CLOUD_NAME) {
                return `/uploads/${file[0].filename}`;
            }
            try {
                const result = await cloudinary.uploader.upload(file[0].path, {
                    folder: 'yash_portfolio'
                });
                return result.secure_url;
            } catch (err) {
                console.error("Cloudinary Upload Error:", err);
                return `/uploads/${file[0].filename}`;
            }
        };

        const imageUrl = await uploadToCloudinary(files.image);
        const dashboardImage = await uploadToCloudinary(files.dashboardImage);
        const mobileImage1 = await uploadToCloudinary(files.mobileImage1);
        const mobileImage2 = await uploadToCloudinary(files.mobileImage2);
        const mobileImage3 = await uploadToCloudinary(files.mobileImage3);

        const newProject = new Project({
            title,
            category,
            introHeading,
            description,
            subDescription,
            features: features ? JSON.parse(features) : [],
            role,
            tools,
            timeline,
            designSystem: {
                font: designFont,
                colors: designColors ? JSON.parse(designColors) : []
            },
            imageUrl,
            dashboardImage,
            mobileImage1,
            mobileImage2,
            mobileImage3
        });

        await newProject.save();
        res.status(201).json(newProject);
    } catch (err) {
        console.error("Upload process error:", err);
        res.status(400).json({ message: err.message });
    }
});

// Delete Project
app.delete('/api/projects/:id', auth, async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);
        res.json({ message: 'Project Deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
