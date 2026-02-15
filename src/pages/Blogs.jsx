import React, { useState, useEffect } from 'react';
import './blogs.css';
import blogData from '../data/blogData.json';
import BlogCard from '../components/BlogCard';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    setBlogs(blogData);
  }, []);

  return (
    <section id="blogs" className="blogs-section">
      <div className="container">
        <div className="row">
          <h2 className="section-title">Our Blog</h2>
        </div>
        <div className="row mt-5">
          {blogs && blogs.length > 0 && 
            blogs.map(blog => <BlogCard key={blog._id} blog={blog} />)
          }
        </div>
      </div>
    </section>
  );
};

export default Blogs;