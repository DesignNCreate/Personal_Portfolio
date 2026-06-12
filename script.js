// Default Books Data
const DEFAULT_BOOKS = [
    {
        id: "b1",
        title: "The Secret History",
        author: "Donna Tartt",
        description: "A misfit student at an elite New England college becomes entangled in the secrets of an eccentric Greek class, leading to a dark murder mystery.",
        rating: 5,
        review: "Masterpiece. The prose is pure art and the dark academic aesthetic is unmatched.",
        status: "read",
        colorClass: "book-color-3",
        height: "195px",
        width: "44px"
    },
    {
        id: "b2",
        title: "Jane Eyre",
        author: "Charlotte Brontë",
        description: "An orphan girl grows up to become a governess at a mysterious estate and falls in love with her brooding, complicated employer.",
        rating: 5,
        review: "My absolute favorite classic. Jane's independence and strength are inspiring.",
        status: "read",
        colorClass: "book-color-1",
        height: "205px",
        width: "38px"
    },
    {
        id: "b3",
        title: "Pride and Prejudice",
        author: "Jane Austen",
        description: "A classic romance exploring manners, upbringing, social class, and marriage in Regency-era England through the witty Elizabeth Bennet.",
        rating: 5,
        review: "Witty, romantic, and beautifully written. Darcy and Lizzy are timeless.",
        status: "read",
        colorClass: "book-color-2",
        height: "190px",
        width: "40px"
    },
    {
        id: "b4",
        title: "Little Women",
        author: "Louisa May Alcott",
        description: "Four sisters—Meg, Jo, Beth, and Amy March—grow up, navigate family life, find love, and discover their callings in 19th century New England.",
        rating: 4,
        review: "Warm, cozy, and emotional. A book that feels like a warm hug.",
        status: "read",
        colorClass: "book-color-4",
        height: "210px",
        width: "46px"
    },
    {
        id: "b5",
        title: "Emma",
        author: "Jane Austen",
        description: "A smart, rich, and headstrong young woman who loves matchmaking gets herself into comical misunderstandings in her small town.",
        rating: 4,
        review: "Delightfully funny. Emma is flawed but incredibly charming.",
        status: "read",
        colorClass: "book-color-5",
        height: "185px",
        width: "36px"
    },
    {
        id: "b6",
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        description: "A brilliant critique of the American Dream in the roaring twenties, told through the perspective of Nick Carraway and the mysterious Jay Gatsby.",
        rating: 4,
        review: "Poetic prose. Captures the glittering and hollow nature of the Jazz Age beautifully.",
        status: "read",
        colorClass: "book-color-6",
        height: "180px",
        width: "34px"
    },
    // TBR Books (Scroll List)
    {
        id: "tbr1",
        title: "Rebecca",
        author: "Daphne du Maurier",
        description: "A classic gothic novel about a young woman marrying a wealthy widower only to discover that the memory of his late wife Rebecca dominates their life.",
        rating: 0,
        review: "",
        status: "tbr"
    },
    {
        id: "tbr2",
        title: "Wuthering Heights",
        author: "Emily Brontë",
        description: "A turbulent tale of passion, vengeance, and family discord set in the lonely Yorkshire moors.",
        rating: 0,
        review: "",
        status: "tbr"
    },
    {
        id: "tbr3",
        title: "The Picture of Dorian Gray",
        author: "Oscar Wilde",
        description: "A philosophical novel about a young man who sells his soul so his portrait will age while he remains youthful and beautiful.",
        rating: 0,
        review: "",
        status: "tbr"
    }
];

// Default Craft Projects (with Yarn/Thread Tracking)
const DEFAULT_PROJECTS = [
    {
        id: "p1",
        name: "Strawberry Crop Top",
        type: "crochet",
        yarnAmount: "3 skeins red cotton yarn, 1 skein green",
        status: "active"
    },
    {
        id: "p2",
        name: "Botanical Hoop Embroidery",
        type: "embroidery",
        yarnAmount: "2 skeins sage green thread, 1 skein rose thread",
        status: "active"
    },
    {
        id: "p3",
        name: "Lavender Cardigan",
        type: "crochet",
        yarnAmount: "6 skeins of bulky lavender wool yarn",
        status: "completed"
    },
    {
        id: "p4",
        name: "Wildflower Tote Bag",
        type: "embroidery",
        yarnAmount: "5 colors of embroidery floss strands",
        status: "completed"
    }
];

// Default Creative Folder Artworks
const DEFAULT_ARTWORKS = {
    "oil-pastel": [
        {
            title: "Meadow Sunrise",
            url: "",
            easiness: "Pretty easy, blending took 30 mins"
        },
        {
            title: "Ocean Shoreline",
            url: "",
            easiness: "Medium difficulty, layering waves needs patience"
        }
    ],
    "digital-art": [
        {
            title: "Neon Forest Path",
            url: "",
            easiness: "Easy, painting leaves with textured custom brushes"
        }
    ],
    "acrylic-painting": [
        {
            title: "Lavender Fields",
            url: "",
            easiness: "Very easy, simple palette knife strokes"
        }
    ],
    "colorpencils": [
        {
            title: "Aesthetic Tea Cup",
            url: "",
            easiness: "Challenging, shading reflections took 2 hours"
        }
    ],
    "alcohol-markers": [
        {
            title: "Cute Coffee Shop Front",
            url: "",
            easiness: "Medium, shading lines requires quick movements"
        }
    ],
    "sketching": [
        {
            title: "Gothic Cathedral Archway",
            url: "",
            easiness: "Hard, getting perspective guidelines took a while"
        }
    ]
};

// Default To-Do list tasks (Silver Gardens theme)
const DEFAULT_TODOS = [
    { id: "td1", text: "Plant lavender seeds in silver gardens", completed: false },
    { id: "td2", text: "Drape fairy lights on sunset trellis", completed: true },
    { id: "td3", text: "Sketch maple leaves in watercolor", completed: false }
];

// App State
let books = [];
let projects = [];
let artworks = {};
let todos = [];
let activeBookIdToRate = null;
let currentFolder = "";

// Initialize App State
function initAppState() {
    // Books State
    const savedBooks = localStorage.getItem('srishti_books');
    if (savedBooks) {
        books = JSON.parse(savedBooks);
    } else {
        books = [...DEFAULT_BOOKS];
        localStorage.setItem('srishti_books', JSON.stringify(books));
    }

    // Projects State
    const savedProjects = localStorage.getItem('srishti_projects');
    if (savedProjects) {
        projects = JSON.parse(savedProjects);
    } else {
        projects = [...DEFAULT_PROJECTS];
        localStorage.setItem('srishti_projects', JSON.stringify(projects));
    }

    // Artworks State
    const savedArtworks = localStorage.getItem('srishti_artworks');
    if (savedArtworks) {
        artworks = JSON.parse(savedArtworks);
    } else {
        artworks = { ...DEFAULT_ARTWORKS };
        localStorage.setItem('srishti_artworks', JSON.stringify(artworks));
    }

    // To-Do list state
    const savedTodos = localStorage.getItem('srishti_todos');
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
    } else {
        todos = [...DEFAULT_TODOS];
        localStorage.setItem('srishti_todos', JSON.stringify(todos));
    }
}

// State Savers
function saveBooks() { localStorage.setItem('srishti_books', JSON.stringify(books)); }
function saveProjects() { localStorage.setItem('srishti_projects', JSON.stringify(projects)); }
function saveArtworks() { localStorage.setItem('srishti_artworks', JSON.stringify(artworks)); }
function saveTodos() { localStorage.setItem('srishti_todos', JSON.stringify(todos)); }

/* ================== Bookshelf Module ================== */
function renderBookshelf() {
    const readBooks = books.filter(b => b.status === 'read');
    const shelf1 = document.getElementById('shelf-1');
    const shelf2 = document.getElementById('shelf-2');
    const shelf3 = document.getElementById('shelf-3');
    
    // Clear old elements (keep the shelf planks)
    document.querySelectorAll('.book').forEach(el => el.remove());

    readBooks.forEach((book, idx) => {
        const bookEl = document.createElement('div');
        bookEl.className = `book ${book.colorClass || getRandomColorClass()}`;
        bookEl.style.height = book.height || getRandomHeight();
        bookEl.style.width = book.width || getRandomWidth();
        bookEl.id = book.id;
        
        bookEl.innerHTML = `<span class="book-spine safira-march-font">${book.title}</span>`;
        bookEl.addEventListener('click', () => openBookModal(book.id));

        // Shelf distribution
        if (idx % 3 === 0) {
            shelf1.insertBefore(bookEl, shelf1.firstChild);
        } else if (idx % 3 === 1) {
            shelf2.insertBefore(bookEl, shelf2.firstChild);
        } else {
            shelf3.insertBefore(bookEl, shelf3.firstChild);
        }
    });
}

function getRandomColorClass() {
    const classes = ['book-color-1', 'book-color-2', 'book-color-3', 'book-color-4', 'book-color-5', 'book-color-6'];
    return classes[Math.floor(Math.random() * classes.length)];
}
function getRandomHeight() {
    const heights = ['180px', '185px', '190px', '195px', '200px', '205px', '210px'];
    return heights[Math.floor(Math.random() * heights.length)];
}
function getRandomWidth() {
    const widths = ['34px', '36px', '38px', '40px', '42px', '44px', '46px'];
    return widths[Math.floor(Math.random() * widths.length)];
}

function renderTbrList() {
    const tbrListEl = document.getElementById('tbr-list');
    tbrListEl.innerHTML = '';

    const tbrBooks = books.filter(b => b.status === 'tbr');

    if (tbrBooks.length === 0) {
        tbrListEl.innerHTML = `<li class="roache-font" style="text-align: center; color: #725126; padding: 20px;">All read! Enter new books below.</li>`;
        return;
    }

    tbrBooks.forEach(book => {
        const li = document.createElement('li');
        li.className = 'tbr-item';
        
        li.innerHTML = `
            <div class="tbr-left">
                <label class="tbr-checkbox-container">
                    <input type="checkbox" onchange="markAsRead('${book.id}', this)">
                    <span class="checkmark"></span>
                </label>
                <span class="tbr-title safira-march-font">${book.title}</span>
            </div>
            <button class="tbr-remove" onclick="removeBook('${book.id}')">&times;</button>
        `;
        tbrListEl.appendChild(li);
    });
}

// Add TBR form listener
document.getElementById('add-tbr-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const input = document.getElementById('tbr-input');
    const title = input.value.trim();
    if (!title) return;

    const newBook = {
        id: 'b_' + Date.now(),
        title: title,
        author: 'Unknown Author',
        description: 'A beautiful book waiting to be explored.',
        rating: 0,
        review: '',
        status: 'tbr'
    };

    books.push(newBook);
    saveBooks();
    renderTbrList();
    input.value = '';
});

function removeBook(id) {
    books = books.filter(b => b.id !== id);
    saveBooks();
    renderTbrList();
    renderBookshelf();
}

function markAsRead(id, checkbox) {
    if (checkbox.checked) {
        activeBookIdToRate = id;
        const book = books.find(b => b.id === id);
        document.getElementById('rating-book-name').textContent = `How would you rate "${book.title}"?`;
        document.getElementById('rating-form').reset();
        document.getElementById('rating-modal').classList.add('active');
    }
}

document.getElementById('rating-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const ratingVal = document.querySelector('input[name="rating"]:checked').value;
    const reviewVal = document.getElementById('rating-review').value.trim();
    
    const bookIndex = books.findIndex(b => b.id === activeBookIdToRate);
    if (bookIndex !== -1) {
        books[bookIndex].status = 'read';
        books[bookIndex].rating = parseInt(ratingVal);
        books[bookIndex].review = reviewVal || 'A wonderful read!';
        
        if (books[bookIndex].author === 'Unknown Author') {
            const author = prompt(`Who is the author of "${books[bookIndex].title}"?`, 'Unknown Author');
            books[bookIndex].author = author || 'Unknown Author';
        }

        books[bookIndex].colorClass = getRandomColorClass();
        books[bookIndex].height = getRandomHeight();
        books[bookIndex].width = getRandomWidth();

        saveBooks();
        renderTbrList();
        renderBookshelf();
    }
    closeRatingModal();
});

function closeRatingModal() {
    document.getElementById('rating-modal').classList.remove('active');
    activeBookIdToRate = null;
    renderTbrList();
}

function openBookModal(id) {
    const book = books.find(b => b.id === id);
    if (!book) return;

    document.getElementById('modal-book-title').textContent = book.title;
    document.getElementById('modal-book-author').textContent = `by ${book.author}`;
    
    const cover = document.getElementById('modal-book-cover');
    cover.className = `book-detail-cover ${book.colorClass || 'book-color-1'}`;
    cover.innerHTML = `<span class="book-spine safira-march-font" style="transform:none; writing-mode:horizontal-tb; font-size:1.1rem; padding: 20px; font-weight:600; text-align:center;">${book.title}</span>`;

    let contentHtml = `<p><strong>Description:</strong> ${book.description}</p>`;
    if (book.review) {
        contentHtml += `<p style="margin-top: 15px; border-left: 3px solid var(--color-accent); padding-left: 10px; font-style: italic;"><strong>My Review:</strong> "${book.review}"</p>`;
    }
    document.getElementById('modal-book-desc').innerHTML = contentHtml;

    const ratingEl = document.getElementById('modal-book-rating');
    ratingEl.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
        ratingEl.innerHTML += i <= book.rating ? '&#9733;' : '&#9734;';
    }

    document.getElementById('book-modal').classList.add('active');
}

function closeBookModal() {
    document.getElementById('book-modal').classList.remove('active');
}

/* ================== Crochet & Embroidery Module ================== */
function renderProjects() {
    const activeList = document.getElementById('active-projects-list');
    const finishedList = document.getElementById('finished-projects-list');
    
    activeList.innerHTML = '';
    finishedList.innerHTML = '';

    const activeProj = projects.filter(p => p.status === 'active');
    const finishedProj = projects.filter(p => p.status === 'completed');

    if (activeProj.length === 0) {
        activeList.innerHTML = `<p class="beckan-font" style="text-align: center; color: #888; font-style: italic; padding: 15px;">No active projects. Start one above!</p>`;
    } else {
        activeProj.forEach(p => {
            const el = document.createElement('div');
            el.className = 'craft-item';
            el.innerHTML = `
                <div class="craft-info">
                    <span class="craft-name">${p.name}</span>
                    <span class="craft-tag tag-${p.type}">${p.type}</span>
                    <span class="craft-yarn">Yarn: ${p.yarnAmount || 'N/A'}</span>
                </div>
                <div class="craft-action">
                    <button class="btn-complete" onclick="completeProject('${p.id}', this)">Done</button>
                    <button class="btn-delete" onclick="deleteProject('${p.id}')">&times;</button>
                </div>
            `;
            activeList.appendChild(el);
        });
    }

    if (finishedProj.length === 0) {
        finishedList.innerHTML = `<p class="beckan-font" style="text-align: center; color: #888; font-style: italic; padding: 15px;">No finished masterpieces yet.</p>`;
    } else {
        finishedProj.forEach(p => {
            const el = document.createElement('div');
            el.className = 'craft-item';
            el.innerHTML = `
                <div class="craft-info">
                    <span class="craft-name">${p.name}</span>
                    <span class="craft-tag tag-${p.type}">${p.type}</span>
                    <span class="craft-yarn">Yarn: ${p.yarnAmount || 'N/A'}</span>
                </div>
                <div class="craft-action">
                    <span class="completed-badge raks-font">Finished</span>
                    <button class="btn-delete" onclick="deleteProject('${p.id}')">&times;</button>
                </div>
            `;
            finishedList.appendChild(el);
        });
    }
}

document.getElementById('add-project-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const nameInput = document.getElementById('project-name');
    const typeInput = document.getElementById('project-type');
    const yarnInput = document.getElementById('project-yarn');

    const name = nameInput.value.trim();
    const type = typeInput.value;
    const yarnAmount = yarnInput.value.trim();

    if (!name) return;

    const newProj = {
        id: 'p_' + Date.now(),
        name: name,
        type: type,
        yarnAmount: yarnAmount || 'Not specified',
        status: 'active'
    };

    projects.push(newProj);
    saveProjects();
    renderProjects();
    nameInput.value = '';
    yarnInput.value = '';
});

function completeProject(id, btnEl) {
    const idx = projects.findIndex(p => p.id === id);
    if (idx !== -1) {
        projects[idx].status = 'completed';
        saveProjects();
        
        const rect = btnEl.getBoundingClientRect();
        spawnPetals(rect.left + rect.width/2 + window.scrollX, rect.top + rect.height/2 + window.scrollY);
        
        setTimeout(() => {
            renderProjects();
        }, 550);
    }
}

function deleteProject(id) {
    projects = projects.filter(p => p.id !== id);
    saveProjects();
    renderProjects();
}

function spawnPetals(x, y) {
    const colors = ['#FADCDD', '#F8C8CA', '#F7E9B9', '#CBE3DB', '#FFF'];
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'confetti';
        
        const size = Math.floor(Math.random() * 8) + 6;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 80 + 30;
        const targetX = Math.cos(angle) * velocity;
        const targetY = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--tx', targetX + 'px');
        particle.style.setProperty('--ty', targetY + 'px');
        particle.style.animation = `petal-float 0.8s cubic-bezier(0.1, 0.8, 0.3, 1) forwards`;
        
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 850);
    }
}

/* ================== Creative Works Gallery Module ================== */
function openFolder(folderName) {
    currentFolder = folderName;
    const formattedTitle = folderName.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase());
    document.getElementById('folder-modal-title').textContent = formattedTitle;
    
    // Reset Form
    document.getElementById('add-art-form').reset();
    
    // Render Gallery
    renderArtGallery();

    // Show Folder Modal
    document.getElementById('folder-modal').classList.add('active');
}

function closeFolderModal() {
    document.getElementById('folder-modal').classList.remove('active');
    currentFolder = "";
}

function renderArtGallery() {
    const galleryEl = document.getElementById('artwork-gallery');
    galleryEl.innerHTML = '';

    const list = artworks[currentFolder] || [];
    if (list.length === 0) {
        galleryEl.innerHTML = `<p class="beckan-font" style="grid-column: 1/-1; text-align: center; color: #888; padding: 40px; font-style: italic;">No artwork logged in this folder yet.</p>`;
        return;
    }

    list.forEach((art, index) => {
        const card = document.createElement('div');
        card.className = 'art-card';
        
        // Image display logic
        let imgHtml = '';
        if (art.url) {
            imgHtml = `<img src="${art.url}" class="art-img" alt="${art.title}" onerror="this.src=''; this.parentNode.innerHTML='<span class=\"placeholder-art-icon\">🎨</span>';">`;
        } else {
            imgHtml = `<span class="placeholder-art-icon">🎨</span>`;
        }

        card.innerHTML = `
            <div class="art-img-wrapper">
                ${imgHtml}
            </div>
            <div class="art-info-box">
                <span class="art-title">${art.title}</span>
                <span class="art-difficulty-badge beckan-font">Easiness: ${art.easiness}</span>
                <button class="tbr-remove" style="align-self:flex-end; margin-top:-5px;" onclick="removeArtwork(${index})">&times;</button>
            </div>
        `;
        galleryEl.appendChild(card);
    });
}

// Add artwork form submit
document.getElementById('add-art-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const titleInput = document.getElementById('art-title');
    const urlInput = document.getElementById('art-url');
    const easinessInput = document.getElementById('art-easiness');

    const title = titleInput.value.trim();
    const url = urlInput.value.trim();
    const easiness = easinessInput.value.trim();

    if (!title || !currentFolder) return;

    if (!artworks[currentFolder]) {
        artworks[currentFolder] = [];
    }

    artworks[currentFolder].push({
        title: title,
        url: url,
        easiness: easiness
    });

    saveArtworks();
    renderArtGallery();
    
    // Reset Form
    titleInput.value = '';
    urlInput.value = '';
    easinessInput.value = '';
});

function removeArtwork(index) {
    if (!currentFolder || !artworks[currentFolder]) return;
    artworks[currentFolder].splice(index, 1);
    saveArtworks();
    renderArtGallery();
}

/* ================== Sunset To-Do List Module ================== */
function renderTodos() {
    const todoListEl = document.getElementById('todo-list');
    todoListEl.innerHTML = '';

    if (todos.length === 0) {
        todoListEl.innerHTML = `<li class="beckan-font" style="text-align: center; color: #4A3225; padding: 20px; font-style: italic;">No tasks logged. Rest and enjoy the gardens!</li>`;
        return;
    }

    todos.forEach(task => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <div class="todo-left">
                <label class="todo-checkbox-container">
                    <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTodo('${task.id}', this)">
                    <span class="todo-checkmark"></span>
                </label>
                <span class="todo-text">${task.text}</span>
            </div>
            <button class="todo-remove" onclick="removeTodo('${task.id}')">&times;</button>
        `;
        todoListEl.appendChild(li);
    });
}

// Add todo form submit
document.getElementById('add-todo-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const input = document.getElementById('todo-input');
    const text = input.value.trim();
    if (!text) return;

    const newTodo = {
        id: 't_' + Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);
    saveTodos();
    renderTodos();
    input.value = '';
});

function toggleTodo(id, checkbox) {
    const idx = todos.findIndex(t => t.id === id);
    if (idx !== -1) {
        todos[idx].completed = checkbox.checked;
        saveTodos();
        
        // Find parent and toggle class for pencil animation trigger
        const itemEl = checkbox.closest('.todo-item');
        if (checkbox.checked) {
            itemEl.classList.add('completed');
        } else {
            itemEl.classList.remove('completed');
        }
    }
}

function removeTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

/* ================== General Page Control ================== */
// Active Navigation Scroll Highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - 120)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Run Setup on page load
window.addEventListener('DOMContentLoaded', () => {
    initAppState();
    renderBookshelf();
    renderTbrList();
    renderProjects();
    renderTodos();
});
