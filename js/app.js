/* ==========================================
   SANGAM COMPUTER INSTITUTE - CORE DB ENGINE
   Location: Aurangabad, Bihar
   ========================================== */

// Local Storage Keys
const KEYS = {
    COURSES: 'sangam_courses',
    NOTES: 'sangam_notes',
    STUDENTS: 'sangam_students',
    MENTORS: 'sangam_mentors',
    QUERIES: 'sangam_queries',
    NOTICES: 'sangam_notices',
    CURRENT_USER: 'sangam_current_user' // Holds active session info
};

// Initial Mock Data Seeding (Runs if localStorage is empty)
function initializeDatabase() {
    // 1. Initial Courses
    if (!localStorage.getItem(KEYS.COURSES)) {
        const defaultCourses = [
            {
                id: 'course-bca',
                title: 'BCA (Bachelor of Computer Applications)',
                duration: '3 Years (6 Semesters)',
                fee: '₹15,000 / Semester',
                description: 'Complete undergraduate degree program in computer applications covering C, C++, Java, DBMS, Networks, and Web development.',
                syllabus: ['C Programming', 'Data Structures', 'Database Management System', 'Computer Networks', 'Java Programming', 'Web Technology'],
                badge: 'cert',
                icon: 'fa-laptop-code'
            },
            {
                id: 'course-adca',
                title: 'ADCA (Advance Diploma in Computer Application)',
                duration: '1 Year (2 Semesters)',
                fee: '₹6,500 Full Course',
                description: 'Advanced diploma designed for professional office computing, digital graphics, accounting spreadsheets, and internet technologies.',
                syllabus: ['Computer Fundamentals', 'MS Office (Word, Excel, PPT)', 'Photoshop & DTP', 'Tally Prime & GST', 'HTML, CSS & JS Basics'],
                badge: 'popular',
                icon: 'fa-user-cog'
            },
            {
                id: 'course-tally',
                title: 'Tally Prime & GST Accounting',
                duration: '3 Months',
                fee: '₹3,500 Full Course',
                description: 'Professional course on ledger management, taxation, GST filing, inventory tracking, and payroll configuration.',
                syllabus: ['Accounting Principles', 'Ledger & Voucher Creation', 'GST Calculations & Billing', 'Payroll Management', 'Audit & Reports'],
                badge: 'popular',
                icon: 'fa-calculator'
            },
            {
                id: 'course-dca',
                title: 'DCA (Diploma in Computer Application)',
                duration: '6 Months',
                fee: '₹4,000 Full Course',
                description: 'Basic certificate program focusing on computer literacy, document creation, data sorting, and web browsing skills.',
                syllabus: ['Operating System (Windows)', 'MS Office Basics', 'Keyboarding Skills', 'Internet & E-mail Operations'],
                badge: 'cert',
                icon: 'fa-desktop'
            },
            {
                id: 'course-python',
                title: 'Python & Data Science Basics',
                duration: '2 Months',
                fee: '₹3,000 Full Course',
                description: 'Learn the fundamentals of Python programming syntax, object-oriented concepts, and basic data analysis using NumPy and Pandas.',
                syllabus: ['Python Syntax & Variables', 'Control Flows & Functions', 'Object Oriented Python', 'File Handling & APIs', 'Introduction to Pandas'],
                badge: 'new',
                icon: 'fa-code'
            }
        ];
        localStorage.setItem(KEYS.COURSES, JSON.stringify(defaultCourses));
    }

    // 2. Initial Mentors
    if (!localStorage.getItem(KEYS.MENTORS)) {
        const defaultMentors = [
            {
                email: 'mentor@sangam.com',
                name: 'Professor Rajesh Kumar',
                subject: 'BCA Core / Python Programming',
                password: 'mentor',
                role: 'mentor'
            },
            {
                email: 'amit@sangam.com',
                name: 'Sir Amit Singh',
                subject: 'ADCA / Tally Accounting',
                password: 'mentor',
                role: 'mentor'
            }
        ];
        localStorage.setItem(KEYS.MENTORS, JSON.stringify(defaultMentors));
    }

    // 3. Initial Students
    if (!localStorage.getItem(KEYS.STUDENTS)) {
        const defaultStudents = [
            {
                email: 'student@sangam.com',
                name: 'Rahul Sharma',
                password: 'student',
                rollNo: 'SCI-2026-081',
                course: 'BCA (Bachelor of Computer Applications)',
                enrolledDate: '2026-01-15',
                status: 'approved',
                role: 'student',
                attendance: '88%',
                marks: '85/100'
            },
            {
                email: 'neha@sangam.com',
                name: 'Neha Kumari',
                password: 'student',
                rollNo: 'SCI-2026-092',
                course: 'ADCA (Advance Diploma in Computer Application)',
                enrolledDate: '2026-02-10',
                status: 'approved',
                role: 'student',
                attendance: '92%',
                marks: '78/100'
            },
            {
                email: 'shivam@sangam.com',
                name: 'Shivam Gupta',
                password: 'student',
                rollNo: 'SCI-2026-103',
                course: 'Tally Prime & GST Accounting',
                enrolledDate: '2026-05-01',
                status: 'pending',
                role: 'student',
                attendance: '0%',
                marks: 'Pending'
            }
        ];
        localStorage.setItem(KEYS.STUDENTS, JSON.stringify(defaultStudents));
    }

    // 4. Initial Course Notes
    if (!localStorage.getItem(KEYS.NOTES)) {
        const defaultNotes = [
            {
                id: 'note-1',
                courseId: 'course-bca',
                subject: 'C Programming',
                chapter: 'Chapter 1: Introduction to C & Pointers',
                author: 'Professor Rajesh Kumar',
                date: '2026-05-25',
                content: `<h3>1. Introduction to C Language</h3>
<p>C is a powerful general-purpose programming language. It was developed by Dennis Ritchie at Bell Laboratories in 1972. It is highly efficient and provides close access to hardware resources, which makes it ideal for writing operating systems and compiler frameworks.</p>

<h3>2. The Structure of a C Program</h3>
<p>Every C program begins with preprocessor directives and contains a <code>main()</code> function, which serves as the entry point of execution.</p>
<pre><code>#include &lt;stdio.h&gt;

int main() {
    printf("Hello Sangam Institute!\\n");
    return 0;
}</code></pre>

<h3>3. Understanding Pointers in C</h3>
<p>A <strong>Pointer</strong> is a variable that stores the memory address of another variable. Declaring pointers is done via the asterisks symbol (<code>*</code>).</p>
<ul>
  <li><code>int x = 10;</code> - Normal integer declaration.</li>
  <li><code>int *ptr = &x;</code> - Pointer <code>ptr</code> stores the address of <code>x</code>.</li>
  <li>Use <code>*ptr</code> to fetch the value stored at that address (Dereferencing).</li>
</ul>
<p>Pointers are essential for dynamic memory allocation (malloc, calloc), arrays management, and passing variables by reference inside functions.</p>`
            },
            {
                id: 'note-2',
                courseId: 'course-bca',
                subject: 'Database Management System',
                chapter: 'Chapter 2: ER Diagrams & SQL Fundamentals',
                author: 'Professor Rajesh Kumar',
                date: '2026-05-28',
                content: `<h3>1. What is DBMS?</h3>
<p>A Database Management System (DBMS) is software designed to store, retrieve, manipulate, and manage collections of data. Example database systems include MySQL, PostgreSQL, and Oracle.</p>

<h3>2. Relational Database Concepts</h3>
<p>Data is stored in Tables (Relations) consisting of Columns (Attributes) and Rows (Tuples). Each row represents a single record, uniquely identified by a <strong>Primary Key</strong>.</p>

<h3>3. Introduction to SQL Commands</h3>
<p>Structured Query Language (SQL) is used to perform relational database operations. Commands are classified into:</p>
<ul>
  <li><strong>DDL (Data Definition Language)</strong>: CREATE, ALTER, DROP</li>
  <li><strong>DML (Data Manipulation Language)</strong>: INSERT, UPDATE, DELETE, SELECT</li>
</ul>
<pre><code>-- Creating a students table
CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    FullName VARCHAR(100),
    BatchCode VARCHAR(20)
);

-- Fetching data
SELECT * FROM Students WHERE BatchCode = 'BCA-BATCH-01';</code></pre>`
            },
            {
                id: 'note-3',
                courseId: 'course-adca',
                subject: 'Photoshop & DTP',
                chapter: 'Chapter 1: Raster Graphics and Layers Layout',
                author: 'Sir Amit Singh',
                date: '2026-05-20',
                content: `<h3>1. Raster vs Vector Graphics</h3>
<p><strong>Raster Graphics</strong> are composed of pixels. When scaled up, they lose clarity and become pixelated. Photoshop is primarily a raster editor. <strong>Vector Graphics</strong> are based on mathematical formulas (used in Illustrator) and can scale infinitely without quality loss.</p>

<h3>2. The Layer System</h3>
<p>Layers in Photoshop allow you to stack elements (images, text, shapes) on top of each other. Using layers allows non-destructive editing, meaning you can edit or hide one layer without impacting other layers.</p>
<ul>
  <li>Use Adjustment Layers for editing exposure and contrast.</li>
  <li>Layer Masks are used to hide portions of a layer without deleting pixels permanently.</li>
  <li>Lock layers to prevent accidental changes during complex designing processes.</li>
</ul>`
            },
            {
                id: 'note-4',
                courseId: 'course-tally',
                subject: 'Tally Prime & GST',
                chapter: 'Chapter 1: Double Entry System & GST Configuration',
                author: 'Sir Amit Singh',
                date: '2026-05-29',
                content: `<h3>1. Double Entry Accounting Rules</h3>
<p>Every transaction affects at least two accounts - a debit and a credit. The total debit amount must equal the total credit amount.</p>

<h3>2. Golden Rules of Bookkeeping</h3>
<ol>
  <li><strong>Personal Account</strong>: Debit the receiver, Credit the giver. (E.g. Bank Account, Suppliers)</li>
  <li><strong>Real Account</strong>: Debit what comes in, Credit what goes out. (E.g. Cash, Furniture, Machinery)</li>
  <li><strong>Nominal Account</strong>: Debit all expenses/losses, Credit all incomes/gains. (E.g. Rent Expense, Sales Revenue)</li>
</ol>

<h3>3. GST Voucher Entries in Tally Prime</h3>
<p>To record tax entries, ensure GST features are enabled under features configuration (F11 key). Choose local GST (CGST + SGST) or interstate GST (IGST) depending on transaction supplier locations.</p>
<pre><code>Purchase Ledger Account -- Dr
CGST Input Tax Account  -- Dr
SGST Input Tax Account  -- Dr
   To Creditors Account -- Cr (Total Invoice amount)</code></pre>`
            }
        ];
        localStorage.setItem(KEYS.NOTES, JSON.stringify(defaultNotes));
    }

    // 5. Initial Notices
    if (!localStorage.getItem(KEYS.NOTICES)) {
        const defaultNotices = [
            {
                id: 'notice-1',
                title: 'Practical Laboratory Exams Schedule',
                content: 'All BCA and ADCA student batches are informed that their practical lab exams start from June 15, 2026. Please collect your admit slips and review lab assignments from your mentors.',
                date: '2026-05-30',
                author: 'Director Office'
            },
            {
                id: 'notice-2',
                title: 'Tally GST Seminar in Aurangabad campus',
                content: 'We are hosting a workshop on industrial GST filing inside the institute auditorium on June 05, 2026. Free registration is open for all current students.',
                date: '2026-05-28',
                author: 'Professor Amit Singh'
            }
        ];
        localStorage.setItem(KEYS.NOTICES, JSON.stringify(defaultNotices));
    }

    // 6. Initial Student Queries
    if (!localStorage.getItem(KEYS.QUERIES)) {
        const defaultQueries = [
            {
                id: 'query-1',
                studentEmail: 'student@sangam.com',
                studentName: 'Rahul Sharma',
                mentorEmail: 'mentor@sangam.com',
                mentorName: 'Professor Rajesh Kumar',
                question: 'Sir, I am facing an issue understanding the dereferencing of double pointers in C (e.g. int **ptr). Could you explain with a diagram?',
                reply: 'Double pointer is a pointer that points to another pointer. If int *p points to x, then int **dp points to p. Dereferencing DP once (**dp) gets you the address stored in p, dereferencing twice (*(*dp)) yields the value of x directly. We will write code for this in tomorrow\'s batch.',
                date: '2026-05-29',
                status: 'resolved'
            },
            {
                id: 'query-2',
                studentEmail: 'student@sangam.com',
                studentName: 'Rahul Sharma',
                mentorEmail: 'mentor@sangam.com',
                mentorName: 'Professor Rajesh Kumar',
                question: 'Can we access databases in Python without using an external framework like Django? Can we write raw SQL commands?',
                reply: null,
                date: '2026-05-31',
                status: 'pending'
            },
            {
                id: 'query-3',
                studentEmail: 'neha@sangam.com',
                studentName: 'Neha Kumari',
                mentorEmail: 'amit@sangam.com',
                mentorName: 'Sir Amit Singh',
                question: 'How do I export invoice vouchers from Tally Prime directly into MS Excel format for payroll processing?',
                reply: null,
                date: '2026-05-30',
                status: 'pending'
            }
        ];
        localStorage.setItem(KEYS.QUERIES, JSON.stringify(defaultQueries));
    }
}

// Call seeder immediately on import
initializeDatabase();

// --- DATABASE FUNCTIONS ---

const DB = {
    // Get Lists
    getCourses: () => JSON.parse(localStorage.getItem(KEYS.COURSES)) || [],
    getNotes: () => JSON.parse(localStorage.getItem(KEYS.NOTES)) || [],
    getStudents: () => JSON.parse(localStorage.getItem(KEYS.STUDENTS)) || [],
    getMentors: () => JSON.parse(localStorage.getItem(KEYS.MENTORS)) || [],
    getQueries: () => JSON.parse(localStorage.getItem(KEYS.QUERIES)) || [],
    getNotices: () => JSON.parse(localStorage.getItem(KEYS.NOTICES)) || [],
    
    // Set Lists
    setCourses: (data) => localStorage.setItem(KEYS.COURSES, JSON.stringify(data)),
    setNotes: (data) => localStorage.setItem(KEYS.NOTES, JSON.stringify(data)),
    setStudents: (data) => localStorage.setItem(KEYS.STUDENTS, JSON.stringify(data)),
    setMentors: (data) => localStorage.setItem(KEYS.MENTORS, JSON.stringify(data)),
    setQueries: (data) => localStorage.setItem(KEYS.QUERIES, JSON.stringify(data)),
    setNotices: (data) => localStorage.setItem(KEYS.NOTICES, JSON.stringify(data)),

    // User Authentication Engine
    login: (email, password, role) => {
        email = email.toLowerCase().trim();
        
        if (role === 'admin') {
            if (email === 'admin@sangam.com' && password === 'admin') {
                const adminUser = { email: 'admin@sangam.com', name: 'System Admin', role: 'admin' };
                sessionStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(adminUser));
                return { success: true, user: adminUser };
            }
            return { success: false, message: 'Invalid Admin Credentials' };
        }
        
        if (role === 'mentor') {
            const mentors = DB.getMentors();
            const mentor = mentors.find(m => m.email.toLowerCase() === email && m.password === password);
            if (mentor) {
                sessionStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(mentor));
                return { success: true, user: mentor };
            }
            return { success: false, message: 'Invalid Mentor Credentials' };
        }
        
        if (role === 'student') {
            const students = DB.getStudents();
            const student = students.find(s => s.email.toLowerCase() === email && s.password === password);
            if (student) {
                if (student.status !== 'approved') {
                    return { success: false, message: 'Account pending Admin approval!' };
                }
                sessionStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(student));
                return { success: true, user: student };
            }
            return { success: false, message: 'Invalid Student Credentials' };
        }
        return { success: false, message: 'Invalid Role Specified' };
    },

    // Session Management
    logout: () => {
        sessionStorage.removeItem(KEYS.CURRENT_USER);
    },

    getCurrentUser: () => {
        return JSON.parse(sessionStorage.getItem(KEYS.CURRENT_USER));
    },

    // Registration Flow (Self Student sign up)
    registerStudent: (name, email, password, courseName) => {
        email = email.toLowerCase().trim();
        const students = DB.getStudents();
        
        if (students.some(s => s.email === email)) {
            return { success: false, message: 'Email already registered!' };
        }

        const newStudent = {
            email,
            name,
            password,
            rollNo: 'SCI-TEMP-' + Math.floor(1000 + Math.random() * 9000),
            course: courseName,
            enrolledDate: new Date().toISOString().split('T')[0],
            status: 'pending',
            role: 'student',
            attendance: '0%',
            marks: 'Pending'
        };

        students.push(newStudent);
        DB.setStudents(students);
        return { success: true, message: 'Registration submitted. Awaiting Admin Approval!' };
    },

    // Admin Methods
    approveStudent: (email) => {
        const students = DB.getStudents();
        const studentIndex = students.findIndex(s => s.email === email);
        if (studentIndex !== -1) {
            students[studentIndex].status = 'approved';
            students[studentIndex].rollNo = 'SCI-2026-' + Math.floor(100 + Math.random() * 900); // assign roll no
            DB.setStudents(students);
            return true;
        }
        return false;
    },

    rejectOrRemoveStudent: (email) => {
        let students = DB.getStudents();
        students = students.filter(s => s.email !== email);
        DB.setStudents(students);
        return true;
    },

    addCourse: (title, duration, fee, description, syllabusList) => {
        const courses = DB.getCourses();
        const id = 'course-' + title.toLowerCase().replace(/[^a-z0-9]/g, '-');
        const newCourse = {
            id,
            title,
            duration,
            fee,
            description,
            syllabus: syllabusList.split(',').map(s => s.trim()).filter(Boolean),
            badge: 'new',
            icon: 'fa-book-open'
        };
        courses.push(newCourse);
        DB.setCourses(courses);
        return newCourse;
    },

    removeCourse: (courseId) => {
        let courses = DB.getCourses();
        courses = courses.filter(c => c.id !== courseId);
        DB.setCourses(courses);
        return true;
    },

    addMentor: (name, email, password, subject) => {
        email = email.toLowerCase().trim();
        const mentors = DB.getMentors();
        if (mentors.some(m => m.email === email)) {
            return { success: false, message: 'Mentor Email already exists!' };
        }
        const newMentor = { name, email, password, subject, role: 'mentor' };
        mentors.push(newMentor);
        DB.setMentors(mentors);
        return { success: true, mentor: newMentor };
    },

    removeMentor: (email) => {
        let mentors = DB.getMentors();
        mentors = mentors.filter(m => m.email !== email);
        DB.setMentors(mentors);
        return true;
    },

    addNotice: (title, content, author) => {
        const notices = DB.getNotices();
        const newNotice = {
            id: 'notice-' + Date.now(),
            title,
            content,
            date: new Date().toISOString().split('T')[0],
            author: author || 'System Administration'
        };
        notices.unshift(newNotice); // add to top
        DB.setNotices(notices);
        return newNotice;
    },

    removeNotice: (id) => {
        let notices = DB.getNotices();
        notices = notices.filter(n => n.id !== id);
        DB.setNotices(notices);
        return true;
    },

    // Mentor / Notes Methods
    addNote: (courseId, subject, chapter, author, content) => {
        const notes = DB.getNotes();
        const newNote = {
            id: 'note-' + Date.now(),
            courseId,
            subject,
            chapter,
            author,
            date: new Date().toISOString().split('T')[0],
            content
        };
        notes.push(newNote);
        DB.setNotes(notes);
        return newNote;
    },

    removeNote: (noteId) => {
        let notes = DB.getNotes();
        notes = notes.filter(n => n.id !== noteId);
        DB.setNotes(notes);
        return true;
    },

    updateStudentGrades: (email, attendance, marks) => {
        const students = DB.getStudents();
        const index = students.findIndex(s => s.email === email);
        if (index !== -1) {
            students[index].attendance = attendance;
            students[index].marks = marks;
            DB.setStudents(students);
            return true;
        }
        return false;
    },

    // Student Q&A Methods
    addQuery: (studentEmail, studentName, question, mentorEmail, mentorName) => {
        const queries = DB.getQueries();
        const newQuery = {
            id: 'query-' + Date.now(),
            studentEmail,
            studentName,
            mentorEmail,
            mentorName,
            question,
            reply: null,
            date: new Date().toISOString().split('T')[0],
            status: 'pending'
        };
        queries.unshift(newQuery);
        DB.setQueries(queries);
        return newQuery;
    },

    replyQuery: (queryId, replyText) => {
        const queries = DB.getQueries();
        const index = queries.findIndex(q => q.id === queryId);
        if (index !== -1) {
            queries[index].reply = replyText;
            queries[index].status = 'resolved';
            DB.setQueries(queries);
            return true;
        }
        return false;
    }
};

// Global Toast Alert Helper
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconClass = 'fa-check-circle';
    if (type === 'error') iconClass = 'fa-exclamation-circle';
    if (type === 'info') iconClass = 'fa-info-circle';
    
    toast.innerHTML = `<i class="fas ${iconClass}"></i><span>${message}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Light / Dark Theme Toggler Support
function setupGlobalTheme() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const savedTheme = localStorage.getItem('sangam_theme');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        if (toggleBtn) toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.body.classList.remove('dark-theme');
        if (toggleBtn) toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            localStorage.setItem('sangam_theme', isDark ? 'dark' : 'light');
            toggleBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            showToast(`${isDark ? 'Dark' : 'Light'} Mode Enabled`, 'info');
        });
    }
}

// Setup common elements after load
window.addEventListener('DOMContentLoaded', () => {
    setupGlobalTheme();
    
    // Navbar visual effects
    const nav = document.querySelector('.navbar');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('navbar-scrolled');
            } else {
                nav.classList.remove('navbar-scrolled');
            }
        });
    }
});
