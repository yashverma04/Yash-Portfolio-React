import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import './AdminPanel.css';

const AdminPanel = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    // For simplicity with Supabase, we'll check if user is logged in via Supabase Auth
    // But for now, we'll keep your localStorage token logic or use Supabase Session
    const token = localStorage.getItem('adminToken');

    const [formData, setFormData] = useState({
        title: '',
        category: 'Web Design',
        introHeading: '',
        description: '',
        subDescription: '',
        features: '',
        role: '',
        tools: '',
        timeline: '',
        designFont: '',
        designColors: '',
        image: null,
        dashboardImage: null,
        mobileImage1: null,
        mobileImage2: null,
        mobileImage3: null
    });

    useEffect(() => {
        if (token) {
            fetchProjects();
        }
    }, [token]);

    const fetchProjects = async () => {
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) console.error('Error fetching:', error);
        else setProjects(data || []);
    };

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === 'file') {
            setFormData({ ...formData, [name]: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        window.location.href = '/login';
    };

    const uploadFile = async (file, bucket = 'project-images') => {
        if (!file) return null;
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from(bucket)
            .upload(filePath, file);

        if (uploadError) {
            console.error('Upload error:', uploadError);
            return null;
        }

        const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
        return data.publicUrl;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Upload all images to Supabase Storage
            const imageUrl = await uploadFile(formData.image);
            const dashboardImage = await uploadFile(formData.dashboardImage);
            const mobileImage1 = await uploadFile(formData.mobileImage1);
            const mobileImage2 = await uploadFile(formData.mobileImage2);
            const mobileImage3 = await uploadFile(formData.mobileImage3);

            if (!imageUrl) {
                alert('Thumbnail is required!');
                setLoading(false);
                return;
            }

            // 2. Prepare data for Supabase table
            const projectData = {
                title: formData.title,
                category: formData.category,
                introHeading: formData.introHeading,
                description: formData.description,
                subDescription: formData.subDescription,
                features: formData.features.split(',').map(f => f.trim()).filter(f => f),
                role: formData.role,
                tools: formData.tools,
                timeline: formData.timeline,
                designSystem: {
                    font: formData.designFont,
                    colors: formData.designColors.split(',').map(c => c.trim()).filter(c => c)
                },
                imageUrl,
                dashboardImage,
                mobileImage1,
                mobileImage2,
                mobileImage3
            };

            const { error } = await supabase
                .from('projects')
                .insert([projectData]);

            if (error) throw error;

            alert('Project Added Successfully!');
            setFormData({
                title: '', category: 'Web Design', introHeading: '', description: '',
                subDescription: '', features: '', role: '', tools: '', timeline: '',
                designFont: '', designColors: '', image: null, dashboardImage: null,
                mobileImage1: null, mobileImage2: null, mobileImage3: null
            });
            fetchProjects();
        } catch (err) {
            alert('Error adding project: ' + err.message);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const deleteProject = async (id) => {
        if (window.confirm('Are you sure?')) {
            const { error } = await supabase
                .from('projects')
                .delete()
                .eq('id', id);

            if (error) console.error('Error deleting:', error);
            else fetchProjects();
        }
    };

    return (
        <div className="admin-container">
            <div className="admin-header">
                <h1>Portfolio CMS</h1>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>

            <div className="admin-layout">
                <form className="admin-form full-form" onSubmit={handleSubmit}>
                    <h2>Add New Project (Full Details)</h2>

                    <div className="form-section">
                        <h3>General Info</h3>
                        <input type="text" name="title" placeholder="Project Title" value={formData.title} onChange={handleChange} required />
                        <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
                        <input type="text" name="introHeading" placeholder="Intro Heading" value={formData.introHeading} onChange={handleChange} />
                        <textarea name="description" placeholder="Short Description" value={formData.description} onChange={handleChange} rows="3" />
                        <textarea name="subDescription" placeholder="Detailed Description" value={formData.subDescription} onChange={handleChange} rows="3" />
                    </div>

                    <div className="form-section">
                        <h3>Project Details</h3>
                        <input type="text" name="features" placeholder="Features (comma separated)" value={formData.features} onChange={handleChange} />
                        <div className="row">
                            <input type="text" name="role" placeholder="Your Role" value={formData.role} onChange={handleChange} />
                            <input type="text" name="timeline" placeholder="Timeline (e.g. 2 Weeks)" value={formData.timeline} onChange={handleChange} />
                        </div>
                        <input type="text" name="tools" placeholder="Tools Used (comma separated)" value={formData.tools} onChange={handleChange} />
                    </div>

                    <div className="form-section">
                        <h3>Design System</h3>
                        <input type="text" name="designFont" placeholder="Font Family" value={formData.designFont} onChange={handleChange} />
                        <input type="text" name="designColors" placeholder="Color Palette (Hex codes, comma separated)" value={formData.designColors} onChange={handleChange} />
                    </div>

                    <div className="form-section">
                        <h3>Assets (Upload)</h3>
                        <div className="file-grid">
                            <div className="file-input">
                                <label>Main Thumbnail</label>
                                <input type="file" name="image" onChange={handleChange} accept="image/*" required />
                            </div>
                            <div className="file-input">
                                <label>Dashboard Image</label>
                                <input type="file" name="dashboardImage" onChange={handleChange} accept="image/*" />
                            </div>
                            <div className="file-input">
                                <label>Mobile View 1</label>
                                <input type="file" name="mobileImage1" onChange={handleChange} accept="image/*" />
                            </div>
                            <div className="file-input">
                                <label>Mobile View 2</label>
                                <input type="file" name="mobileImage2" onChange={handleChange} accept="image/*" />
                            </div>
                            <div className="file-input">
                                <label>Mobile View 3</label>
                                <input type="file" name="mobileImage3" onChange={handleChange} accept="image/*" />
                            </div>
                        </div>
                    </div>

                    <button type="submit" disabled={loading} className="submit-btn">
                        {loading ? 'Publishing...' : 'Publish Complete Project'}
                    </button>
                </form>

                <div className="admin-projects-list">
                    <h2>Dynamic Projects ({projects.length})</h2>
                    <div className="project-items-grid">
                        {projects.length === 0 ? (
                            <p style={{ color: '#555' }}>No dynamic projects added yet.</p>
                        ) : (
                            projects.map(p => (
                                <div key={p._id} className="project-item-card">
                                    <div className="project-info">
                                        <h3>{p.title}</h3>
                                        <span>{p.category}</span>
                                    </div>
                                    <button onClick={() => deleteProject(p._id)} className="delete-btn">Delete</button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
