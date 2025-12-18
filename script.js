// Load blog data from JSON file
let blogData = [];
let currentSlide = 0;
let currentTestimonial = 0;
let isLoggedIn = false;
let editingPostId = null;

const testimonials = [
    {
        text: "TechBlog has been an invaluable resource for my development journey. The tutorials are clear, practical, and always up-to-date with the latest technologies.",
        author: "Alex Johnson",
        role: "Senior Full Stack Developer"
    },
    {
        text: "I've learned more from TechBlog in 6 months than I did in years of scattered online learning. The quality and depth of content is exceptional.",
        author: "Maria Garcia",
        role: "Frontend Developer at Google"
    },
    {
        text: "The best tech blog out there! Every article is well-researched, easy to follow, and packed with actionable insights. Highly recommended!",
        author: "David Kim",
        role: "Software Engineer at Microsoft"
    }
];

// Load blog data from JSON file
fetch('blogData.json')
    .then(response => response.json())
    .then(data => {
        blogData = data;
        renderBlogCards();
    })
    .catch(error => {
        console.error('Error loading blog data:', error);
        // Fallback data if JSON file not found
        blogData = [
            {
                id: 1,
                title: "Getting Started with Modern JavaScript",
                author: "Sarah Johnson",
                date: "Dec 15, 2024",
                excerpt: "Learn the fundamentals of modern JavaScript including ES6+ features, async/await, and more...",
                content: "JavaScript has evolved significantly over the years. In this comprehensive guide, we'll explore modern JavaScript features that every developer should know.",
                image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=1074&auto=format&fit=crop"
            }
        ];
        renderBlogCards();
    });

function renderBlogCards() {
    const grid = document.getElementById('blogGrid');
    grid.innerHTML = blogData.map(blog => `
        <div class="blog-card" onclick="showBlogDetail(${blog.id})">
            <img src="${blog.image}" alt="${blog.title}">
            <div class="blog-content">
                <h3>${blog.title}</h3>
                <div class="blog-meta">${blog.author} • ${blog.date}</div>
                <p class="blog-excerpt">${blog.excerpt}</p>
                <a class="read-more">Read More →</a>
            </div>
        </div>
    `).join('');
}

function renderDashboardTable() {
    const tbody = document.getElementById('postsTableBody');
    tbody.innerHTML = blogData.map(blog => `
        <tr>
            <td>${blog.title}</td>
            <td>${blog.author}</td>
            <td>${blog.date}</td>
            <td>
                <div class="action-btns">
                    <button class="edit-btn" onclick="editPost(${blog.id})">Edit</button>
                    <button class="delete-btn" onclick="deletePost(${blog.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function initCarousel() {
    const dotsContainer = document.getElementById('carouselDots');
    const slides = document.querySelectorAll('.carousel-slide');
    
    dotsContainer.innerHTML = Array.from(slides).map((_, i) => 
        `<span class="dot ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></span>`
    ).join('');

    setInterval(() => {
        moveCarousel(1);
    }, 5000);
}

function moveCarousel(direction) {
    const wrapper = document.getElementById('carouselWrapper');
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    
    wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function goToSlide(index) {
    const wrapper = document.getElementById('carouselWrapper');
    const dots = document.querySelectorAll('.dot');
    
    currentSlide = index;
    wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function rotateTestimonial() {
    const content = document.getElementById('testimonialContent');
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    const t = testimonials[currentTestimonial];
    
    content.style.opacity = '0';
    setTimeout(() => {
        content.innerHTML = `
            <div class="testimonial-text">"${t.text}"</div>
            <div class="testimonial-author">${t.author}</div>
            <div class="testimonial-role">${t.role}</div>
        `;
        content.style.opacity = '1';
    }, 300);
}

function showBlogDetail(id) {
    const blog = blogData.find(b => b.id === id);
    if (!blog) return;

    document.querySelectorAll('.section-container').forEach(el => el.classList.add('hidden'));
    
    const detailSection = document.getElementById('blog-detail');
    const detailContent = document.getElementById('detailContent');
    
    detailContent.innerHTML = `
        <img src="${blog.image}" alt="${blog.title}">
        <h1>${blog.title}</h1>
        <div class="blog-meta" style="text-align: center; margin-bottom: 2rem; font-size: 1.1rem;">
            ${blog.author} • ${blog.date}
        </div>
        <p style="font-size: 1.1rem; line-height: 1.8;">${blog.content}</p>
    `;
    
    detailSection.classList.add('active');
}

function showSection(section) {
    document.querySelectorAll('.section-container').forEach(el => el.classList.add('hidden'));
    document.getElementById('blog-detail').classList.remove('active');
    
    if (section === 'dashboard' && !isLoggedIn) {
        document.getElementById('dashboard').classList.remove('hidden');
    } else if (section === 'blog') {
        document.getElementById('blog').classList.remove('hidden');
    } else {
        document.getElementById(section).classList.remove('hidden');
    }
}

function toggleTheme() {
    const body = document.body;
    const current = body.getAttribute('data-theme');
    const newTheme = current === 'light' ? 'dark' : 'light';
    body.setAttribute('data-theme', newTheme);
}

function handleSubmit(e) {
    e.preventDefault();
    alert('Message sent successfully! We will get back to you soon.');
    e.target.reset();
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === 'admin123') {
        isLoggedIn = true;
        document.getElementById('loginSection').classList.add('hidden');
        document.getElementById('dashboardContent').classList.remove('hidden');
        renderDashboardTable();
    } else {
        alert('Invalid credentials! Try: admin / admin123');
    }
}

function handleLogout() {
    isLoggedIn = false;
    document.getElementById('loginSection').classList.remove('hidden');
    document.getElementById('dashboardContent').classList.add('hidden');
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
}

function showAddForm() {
    document.getElementById('postForm').classList.remove('hidden');
    document.getElementById('editPostId').value = '';
    document.getElementById('postTitle').value = '';
    document.getElementById('postAuthor').value = '';
    document.getElementById('postDate').value = '';
    document.getElementById('postExcerpt').value = '';
    document.getElementById('postContent').value = '';
    document.getElementById('postImage').value = '';
    editingPostId = null;
}

function cancelEdit() {
    document.getElementById('postForm').classList.add('hidden');
    editingPostId = null;
}

function savePost() {
    const title = document.getElementById('postTitle').value;
    const author = document.getElementById('postAuthor').value;
    const date = document.getElementById('postDate').value;
    const excerpt = document.getElementById('postExcerpt').value;
    const content = document.getElementById('postContent').value;
    const image = document.getElementById('postImage').value;

    if (!title || !author || !date || !excerpt || !content || !image) {
        alert('Please fill all fields');
        return;
    }

    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
    });

    if (editingPostId !== null) {
        const index = blogData.findIndex(p => p.id === editingPostId);
        if (index !== -1) {
            blogData[index] = {
                ...blogData[index],
                title,
                author,
                date: formattedDate,
                excerpt,
                content,
                image
            };
        }
    } else {
        const newId = Math.max(...blogData.map(p => p.id)) + 1;
        blogData.push({
            id: newId,
            title,
            author,
            date: formattedDate,
            excerpt,
            content,
            image
        });
    }

    renderBlogCards();
    renderDashboardTable();
    cancelEdit();
    alert(editingPostId ? 'Post updated successfully!' : 'Post added successfully!');
}

function editPost(id) {
    const post = blogData.find(p => p.id === id);
    if (!post) return;

    editingPostId = id;
    document.getElementById('postForm').classList.remove('hidden');
    document.getElementById('editPostId').value = id;
    document.getElementById('postTitle').value = post.title;
    document.getElementById('postAuthor').value = post.author;
    
    const dateStr = new Date(post.date).toISOString().split('T')[0];
    document.getElementById('postDate').value = dateStr;
    
    document.getElementById('postExcerpt').value = post.excerpt;
    document.getElementById('postContent').value = post.content;
    document.getElementById('postImage').value = post.image;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deletePost(id) {
    if (!confirm('Are you sure you want to delete this post?')) return;

    const index = blogData.findIndex(p => p.id === id);
    if (index !== -1) {
        blogData.splice(index, 1);
        renderBlogCards();
        renderDashboardTable();
        alert('Post deleted successfully!');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    document.getElementById('testimonialContent').style.transition = 'opacity 0.3s';
    setInterval(rotateTestimonial, 7000);
});