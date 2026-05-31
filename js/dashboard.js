/* ==========================================
   SANGAM COMPUTER INSTITUTE - DASHBOARD CONTROL
   Location: Aurangabad, Bihar
   ========================================== */

// Check active session on load
let currentUser = null;

// Initialize Dashboard Panel
window.addEventListener('DOMContentLoaded', () => {
    currentUser = DB.getCurrentUser();
    if (!currentUser) {
        showToast('Session expired. Please log in.', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1200);
        return;
    }

    // Set user profile info in sidebar
    document.getElementById('user-profile-name').textContent = currentUser.name;
    document.getElementById('user-profile-role').textContent = currentUser.role;
    
    // Set initials avatar
    const initials = currentUser.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    document.getElementById('user-avatar-initials').textContent = initials;

    // Set Live Date
    const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    document.getElementById('dash-live-date').textContent = new Date().toLocaleDateString('en-US', dateOptions);

    // Setup portal sections based on role
    setupPortalView();
});

// Logout Session handler
function handleLogout() {
    DB.logout();
    showToast('Logged out successfully!', 'info');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

// ----------------------------------------------------
// PORTAL ROUTING ENGINE
// ----------------------------------------------------
function setupPortalView() {
    const role = currentUser.role;
    
    // Hide all portal divisions
    document.querySelectorAll('.role-portal').forEach(p => p.style.display = 'none');

    // Display active role portal
    const activePortal = document.getElementById(`${role}-portal`);
    if (activePortal) activePortal.style.display = 'block';

    // Update Header Dashboard Title
    const headerTitle = document.getElementById('dash-header-role-title');
    if (role === 'student') headerTitle.textContent = 'Student Workspace';
    if (role === 'mentor') headerTitle.textContent = 'Mentor Control Desk';
    if (role === 'admin') headerTitle.textContent = 'Administration Suite';

    // Generate dynamic sidebar navigation
    buildSidebarNav(role);

    // Run Initial renders for active tabs
    triggerPortalInitialRenders(role);
}

// Sidebar Navigation Builder
function buildSidebarNav(role) {
    const navContainer = document.getElementById('sidebar-nav-container');
    let navHtml = '';

    if (role === 'student') {
        navHtml = `
            <li class="side-link active" onclick="switchTab('student', 'overview', this)">
                <i class="fas fa-th-large"></i> Overview
            </li>
            <li class="side-link" onclick="switchTab('student', 'notes', this)">
                <i class="fas fa-book-open"></i> Notes Library
            </li>
            <li class="side-link" onclick="switchTab('student', 'queries', this)">
                <i class="fas fa-question-circle"></i> Ask a Mentor
            </li>
            <li class="side-link" onclick="switchTab('student', 'notices', this)">
                <i class="fas fa-bullhorn"></i> Bulletins
            </li>
        `;
    } else if (role === 'mentor') {
        navHtml = `
            <li class="side-link active" onclick="switchTab('mentor', 'overview', this)">
                <i class="fas fa-th-large"></i> Welcome Desk
            </li>
            <li class="side-link" onclick="switchTab('mentor', 'notes', this)">
                <i class="fas fa-file-upload"></i> Manage Notes
            </li>
            <li class="side-link" onclick="switchTab('mentor', 'queries', this)">
                <i class="fas fa-envelope-open-text"></i> Student Queries
            </li>
            <li class="side-link" onclick="switchTab('mentor', 'grades', this)">
                <i class="fas fa-chart-line"></i> Record Grades
            </li>
        `;
    } else if (role === 'admin') {
        navHtml = `
            <li class="side-link active" onclick="switchTab('admin', 'overview', this)">
                <i class="fas fa-th-large"></i> Control Center
            </li>
            <li class="side-link" onclick="switchTab('admin', 'courses', this)">
                <i class="fas fa-laptop-code"></i> Manage Courses
            </li>
            <li class="side-link" onclick="switchTab('admin', 'mentors', this)">
                <i class="fas fa-chalkboard-teacher"></i> Manage Mentors
            </li>
            <li class="side-link" onclick="switchTab('admin', 'students', this)">
                <i class="fas fa-user-graduate"></i> Enrollments
            </li>
            <li class="side-link" onclick="switchTab('admin', 'notices', this)">
                <i class="fas fa-bullhorn"></i> Post Notices
            </li>
        `;
    }

    navContainer.innerHTML = navHtml;
}

// Switching Tabs between dashboard sections
function switchTab(portalPrefix, tabId, element) {
    // 1. Remove active state from all nav items
    document.querySelectorAll('.side-link').forEach(el => el.classList.remove('active'));
    element.classList.add('active');

    // 2. Hide all sections within the portal
    document.querySelectorAll(`#${portalPrefix}-portal .dash-section`).forEach(sec => sec.classList.remove('active'));
    
    // 3. Show target section
    const targetSection = document.getElementById(`${portalPrefix}-${tabId}`);
    if (targetSection) targetSection.classList.add('active');

    // 4. Update breadcrumbs
    document.getElementById('dash-header-breadcrumbs').textContent = 
        `Sangam Computer Institute > ${portalPrefix.toUpperCase()} > ${tabId.toUpperCase()}`;

    // 5. Trigger specific rendering rules
    triggerTabRender(portalPrefix, tabId);
}

// Run renders depending on the role on first boot
function triggerPortalInitialRenders(role) {
    if (role === 'student') {
        renderStudentOverview();
    } else if (role === 'mentor') {
        renderMentorOverview();
    } else if (role === 'admin') {
        renderAdminOverview();
    }
}

// Redirect tab triggers to render functions
function triggerTabRender(role, tabId) {
    if (role === 'student') {
        if (tabId === 'overview') renderStudentOverview();
        if (tabId === 'notes') renderStudentNotesLibrary();
        if (tabId === 'queries') renderStudentQueriesTimeline();
        if (tabId === 'notices') renderStudentBulletins();
    } else if (role === 'mentor') {
        if (tabId === 'overview') renderMentorOverview();
        if (tabId === 'notes') renderMentorNotesManager();
        if (tabId === 'queries') renderMentorQueriesBoard();
        if (tabId === 'grades') renderMentorGradesTable();
    } else if (role === 'admin') {
        if (tabId === 'overview') renderAdminOverview();
        if (tabId === 'courses') renderAdminCoursesManager();
        if (tabId === 'mentors') renderAdminMentorsManager();
        if (tabId === 'students') renderAdminStudentsManager();
        if (tabId === 'notices') renderAdminNoticesManager();
    }
}


// ====================================================
// STUDENT CONTROLLERS
// ====================================================

function renderStudentOverview() {
    // Set Student Details in Profile Card
    const students = DB.getStudents();
    const activeStudent = students.find(s => s.email === currentUser.email);
    
    if (activeStudent) {
        document.getElementById('student-stat-attendance').textContent = activeStudent.attendance || '0%';
        document.getElementById('student-stat-marks').textContent = activeStudent.marks || 'Pending';
        
        document.getElementById('student-p-name').textContent = activeStudent.name;
        document.getElementById('student-p-email').textContent = activeStudent.email;
        document.getElementById('student-p-roll').textContent = activeStudent.rollNo;
        document.getElementById('student-p-course').textContent = activeStudent.course;
        
        // Initial letter for avatar
        document.getElementById('student-p-avatar').textContent = activeStudent.name[0].toUpperCase();
    }

    // Render Recent Notices
    const notices = DB.getNotices().slice(0, 3);
    const noticesContainer = document.getElementById('student-notices-list');
    
    if (notices.length === 0) {
        noticesContainer.innerHTML = '<p style="font-style:italic; color:var(--text-muted);">No notices posted yet.</p>';
    } else {
        noticesContainer.innerHTML = notices.map(n => `
            <div class="notice-item">
                <div class="notice-item-header">
                    <span><i class="far fa-user"></i> ${n.author}</span>
                    <span><i class="far fa-calendar"></i> ${n.date}</span>
                </div>
                <h4>${n.title}</h4>
                <p>${n.content}</p>
            </div>
        `).join('');
    }
}

// Student notes dashboard render
function renderStudentNotesLibrary() {
    const courses = DB.getCourses();
    const notes = DB.getNotes();
    const student = DB.getStudents().find(s => s.email === currentUser.email);
    
    // Highlight student's registered course
    const courseSidebar = document.getElementById('student-library-course-list');
    
    courseSidebar.innerHTML = courses.map(course => {
        // Find notes related to this course
        const courseNotes = notes.filter(n => n.courseId === course.id);
        const isActive = student && student.course === course.title;
        
        return `
            <li class="notes-course-btn ${isActive ? 'active' : ''}" onclick="showCourseNotesChapters('${course.id}', '${course.title}')">
                <span>${course.title.split(' (')[0]}</span>
                <span class="badge">${courseNotes.length} notes</span>
            </li>
        `;
    }).join('');

    // Load initial notes if course matches
    if (student) {
        const studentCourseObj = courses.find(c => c.title === student.course);
        if (studentCourseObj) {
            showCourseNotesChapters(studentCourseObj.id, studentCourseObj.title);
        }
    }
}

// Render chapters in the note list
function showCourseNotesChapters(courseId, courseTitle) {
    const notes = DB.getNotes().filter(n => n.courseId === courseId);
    const viewerPane = document.getElementById('note-viewer-pane');

    // Toggle active sidebar states visually
    const buttons = document.querySelectorAll('.notes-course-btn');
    buttons.forEach(btn => {
        if (btn.textContent.includes(courseTitle.split(' (')[0])) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    if (notes.length === 0) {
        viewerPane.innerHTML = `
            <div class="note-empty-state">
                <i class="fas fa-folder-open"></i>
                <h3>No study notes uploaded for this course</h3>
                <p>Faculty mentors are currently updating the curriculum notes. Check back later!</p>
            </div>
        `;
        return;
    }

    // Render Chapters layout
    viewerPane.className = 'note-viewer';
    viewerPane.innerHTML = `
        <div class="note-viewer-header">
            <div class="note-viewer-title">
                <h2>${courseTitle} Lectures</h2>
                <span><i class="fas fa-file-invoice"></i> Select a chapter below to read:</span>
            </div>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
            ${notes.map(note => `
                <div class="summary-card" style="cursor:pointer; padding: 1.2rem; border-color: rgba(99, 102, 241, 0.2);" onclick="readLectureNote('${note.id}')">
                    <div style="display:flex; flex-direction:column; gap:0.25rem;">
                        <span style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">${note.subject}</span>
                        <h4 style="font-size:0.92rem; font-weight:700;">${note.chapter}</h4>
                        <span style="font-size:0.7rem; color:var(--primary); font-weight:600;"><i class="far fa-user"></i> ${note.author}</span>
                    </div>
                </div>
            `).join('')}
        </div>
        <div id="lecture-read-box" style="border-top:1px solid var(--border-color); padding-top:2rem;">
            <p style="font-style:italic; color:var(--text-muted); text-align:center;">Click a chapter card above to load note chapters</p>
        </div>
    `;
}

// Read detailed notes
function readLectureNote(noteId) {
    const note = DB.getNotes().find(n => n.id === noteId);
    const readBox = document.getElementById('lecture-read-box');
    
    if (note) {
        readBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 1.5rem; background: var(--bg-main); padding: 0.8rem 1.2rem; border-radius: var(--radius-sm);">
                <span style="font-size:0.85rem; font-weight:600;"><i class="fas fa-tag"></i> Subject: ${note.subject}</span>
                <span style="font-size:0.85rem; color:var(--text-muted);"><i class="far fa-calendar-alt"></i> Published: ${note.date}</span>
            </div>
            <h3 style="font-size: 1.5rem; color: var(--primary); margin-bottom: 1rem;">${note.chapter}</h3>
            <div class="note-content-body">${note.content}</div>
        `;
    }
}

// Student ticket layout
function renderStudentQueriesTimeline() {
    const mentors = DB.getMentors();
    const selectEl = document.getElementById('query-mentor');
    
    // Populate mentor dropdown selection
    if (selectEl) {
        selectEl.innerHTML = mentors.map(m => `
            <option value="${m.email}">${m.name} (${m.subject})</option>
        `).join('');
    }

    const queries = DB.getQueries().filter(q => q.studentEmail === currentUser.email);
    const timeline = document.getElementById('student-queries-timeline');
    
    if (queries.length === 0) {
        timeline.innerHTML = '<p style="font-style:italic; color:var(--text-muted); text-align:center;">You have not submitted any queries yet.</p>';
        return;
    }

    timeline.innerHTML = queries.map(q => {
        const isResolved = q.status === 'resolved';
        return `
            <div class="query-card">
                <div class="query-header">
                    <span><i class="far fa-user-tie"></i> Sent to: ${q.mentorName}</span>
                    <span><i class="far fa-calendar"></i> ${q.date}</span>
                </div>
                <div class="query-question">
                    <i class="fas fa-question-circle"></i>
                    <span>${q.question}</span>
                </div>
                <div class="badge-status ${q.status}" style="margin-bottom: 0.8rem;">${q.status}</div>
                ${isResolved ? `
                    <div class="query-answer">
                        <div class="query-answer-header">
                            <span>REPLY BY FACULTY</span>
                            <span>Resolved</span>
                        </div>
                        <p>${q.reply}</p>
                    </div>
                ` : `
                    <div class="query-no-answer">
                        <i class="fas fa-clock"></i> Doubts are pending faculty review.
                    </div>
                `}
            </div>
        `;
    }).join('');
}

// Form submit query
function handleAskQuery(event) {
    event.preventDefault();
    const mentorEmail = document.getElementById('query-mentor').value;
    const question = document.getElementById('query-text').value;

    const mentors = DB.getMentors();
    const mentor = mentors.find(m => m.email === mentorEmail);
    const mentorName = mentor ? mentor.name : 'Faculty Mentor';

    DB.addQuery(currentUser.email, currentUser.name, question, mentorEmail, mentorName);
    showToast('Question submitted to faculty!', 'success');
    document.getElementById('ask-query-form').reset();
    renderStudentQueriesTimeline();
}

function renderStudentBulletins() {
    const notices = DB.getNotices();
    const listEl = document.getElementById('student-full-notices-list');
    
    if (notices.length === 0) {
        listEl.innerHTML = '<p style="font-style:italic; color:var(--text-muted);">No notices posted.</p>';
        return;
    }

    listEl.innerHTML = notices.map(n => `
        <div class="notice-item" style="margin-bottom:1rem;">
            <div class="notice-item-header">
                <span><i class="fas fa-user-shield"></i> Posted By: ${n.author}</span>
                <span><i class="far fa-calendar-alt"></i> ${n.date}</span>
            </div>
            <h4>${n.title}</h4>
            <p>${n.content}</p>
        </div>
    `).join('');
}


// ====================================================
// MENTOR CONTROLLERS
// ====================================================

function renderMentorOverview() {
    const notes = DB.getNotes();
    const queries = DB.getQueries();
    
    // Count specific notes and queries relating to this mentor
    const myNotesCount = notes.filter(n => n.author === currentUser.name).length;
    const myPendingQueries = queries.filter(q => q.mentorEmail === currentUser.email && q.status === 'pending').length;

    // Get count of students taking the course this mentor teaches
    // Since mentor subject title contains tags (e.g. BCA, ADCA, Tally)
    const students = DB.getStudents();
    let classSize = 0;
    
    students.forEach(s => {
        if (currentUser.subject.toLowerCase().includes(s.course.split(' (')[0].toLowerCase())) {
            classSize++;
        }
    });

    document.getElementById('mentor-stat-students').textContent = classSize;
    document.getElementById('mentor-stat-notes').textContent = myNotesCount;
    document.getElementById('mentor-stat-queries').textContent = myPendingQueries;
}

function renderMentorNotesManager() {
    // Populate course options
    const courses = DB.getCourses();
    const selectEl = document.getElementById('note-course');
    if (selectEl) {
        selectEl.innerHTML = courses.map(c => `
            <option value="${c.id}">${c.title}</option>
        `).join('');
    }

    // List notes published by this mentor
    const myNotes = DB.getNotes().filter(n => n.author === currentUser.name);
    const listEl = document.getElementById('mentor-published-notes-list');

    if (myNotes.length === 0) {
        listEl.innerHTML = '<p style="font-style:italic; color:var(--text-muted); text-align:center;">You have not published any chapters yet.</p>';
        return;
    }

    listEl.innerHTML = myNotes.map(n => `
        <div class="query-card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.5rem;">
                <span style="font-size:0.75rem; color:var(--primary); font-weight:700;">${n.subject}</span>
                <button onclick="handleDeleteNote('${n.id}')" class="btn btn-secondary" style="padding:0.25rem 0.6rem; color:#ef4444; border-color:#ef444430; font-size:0.78rem;">
                    <i class="far fa-trash-alt"></i> Delete
                </button>
            </div>
            <h4 style="font-size:1rem; font-weight:700; margin-bottom:0.25rem;">${n.chapter}</h4>
            <span style="font-size:0.75rem; color:var(--text-muted);"><i class="far fa-calendar-alt"></i> Created: ${n.date}</span>
        </div>
    `).join('');
}

function handlePublishNote(event) {
    event.preventDefault();
    const courseId = document.getElementById('note-course').value;
    const subject = document.getElementById('note-subject').value;
    const chapter = document.getElementById('note-chapter').value;
    const content = document.getElementById('note-content').value;

    DB.addNote(courseId, subject, chapter, currentUser.name, content);
    showToast('Chapter notes published successfully!', 'success');
    document.getElementById('publish-note-form').reset();
    renderMentorNotesManager();
    renderMentorOverview();
}

function handleDeleteNote(noteId) {
    if (confirm('Are you sure you want to delete this note?')) {
        DB.removeNote(noteId);
        showToast('Study note deleted', 'info');
        renderMentorNotesManager();
        renderMentorOverview();
    }
}

function renderMentorQueriesBoard() {
    const queries = DB.getQueries().filter(q => q.mentorEmail === currentUser.email);
    const tbody = document.getElementById('mentor-queries-table-body');

    if (queries.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; font-style:italic; color:var(--text-muted);">No queries matching your faculty account.</td></tr>';
        return;
    }

    tbody.innerHTML = queries.map(q => {
        const isResolved = q.status === 'resolved';
        return `
            <tr>
                <td>
                    <div style="font-weight:600;">${q.studentName}</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">${q.studentEmail}</div>
                </td>
                <td style="max-width:320px;">
                    <div style="font-weight:550; font-size:0.9rem; margin-bottom:0.25rem;">"${q.question}"</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">Posted: ${q.date}</div>
                    ${isResolved ? `
                        <div style="font-size:0.8rem; color:var(--success); margin-top:0.4rem; background:rgba(16,185,129,0.05); padding:0.5rem; border-left:2px solid var(--success);">
                            <strong>Reply:</strong> ${q.reply}
                        </div>
                    ` : ''}
                </td>
                <td>
                    <span class="badge-status ${q.status}">${q.status}</span>
                </td>
                <td>
                    ${isResolved ? `
                        <button class="btn btn-secondary" style="padding:0.4rem 0.8rem; font-size:0.8rem;" disabled>Answered</button>
                    ` : `
                        <button onclick="openReplyModal('${q.id}', '${q.question.replace(/'/g, "\\'")}')" class="btn btn-accent" style="padding:0.4rem 0.8rem; font-size:0.8rem;">
                            <i class="fas fa-reply"></i> Reply
                        </button>
                    `}
                </td>
            </tr>
        `;
    }).join('');
}

// Modal open/close for queries
function openReplyModal(queryId, questionText) {
    document.getElementById('reply-query-id').value = queryId;
    document.getElementById('reply-student-question').textContent = questionText;
    document.getElementById('reply-modal').classList.add('active');
}

function closeReplyModal() {
    document.getElementById('reply-modal').classList.remove('active');
}

function handleQueryReplySubmit(event) {
    event.preventDefault();
    const queryId = document.getElementById('reply-query-id').value;
    const replyText = document.getElementById('reply-text-area').value;

    const res = DB.replyQuery(queryId, replyText);
    if (res) {
        showToast('Reply submitted to student dashboard!', 'success');
        closeReplyModal();
        document.getElementById('reply-form').reset();
        renderMentorQueriesBoard();
        renderMentorOverview();
    }
}

// Record grades / attendance lists
function renderMentorGradesTable() {
    const students = DB.getStudents();
    const tbody = document.getElementById('mentor-grades-table-body');
    
    // Filter students taking matching mentor subjects
    const myStudents = students.filter(s => 
        currentUser.subject.toLowerCase().includes(s.course.split(' (')[0].toLowerCase()) && s.status === 'approved'
    );

    if (myStudents.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; font-style:italic; color:var(--text-muted);">No enrolled students found in your course domains.</td></tr>';
        return;
    }

    tbody.innerHTML = myStudents.map(s => `
        <tr>
            <td><strong>${s.rollNo}</strong></td>
            <td>${s.name}</td>
            <td style="font-size:0.82rem; color:var(--text-muted);">${s.course.split(' (')[0]}</td>
            <td><span style="font-weight:600; color:var(--primary);">${s.attendance}</span></td>
            <td><span style="font-weight:600; color:var(--secondary);">${s.marks}</span></td>
            <td>
                <button onclick="openGradeModal('${s.email}', '${s.name}', '${s.attendance}', '${s.marks}')" class="btn btn-primary" style="padding:0.4rem 0.8rem; font-size:0.8rem;">
                    <i class="fas fa-edit"></i> Edit Report
                </button>
            </td>
        </tr>
    `).join('');
}

function openGradeModal(email, name, currentAttendance, currentMarks) {
    document.getElementById('grade-student-email').value = email;
    document.getElementById('grade-student-title').textContent = `Report Card: ${name}`;
    document.getElementById('grade-attendance').value = currentAttendance;
    document.getElementById('grade-marks').value = currentMarks;
    document.getElementById('grade-modal').classList.add('active');
}

function closeGradeModal() {
    document.getElementById('grade-modal').classList.remove('active');
}

function handleGradeSubmit(event) {
    event.preventDefault();
    const email = document.getElementById('grade-student-email').value;
    const attendance = document.getElementById('grade-attendance').value;
    const marks = document.getElementById('grade-marks').value;

    const res = DB.updateStudentGrades(email, attendance, marks);
    if (res) {
        showToast('Grades updated successfully!', 'success');
        closeGradeModal();
        renderMentorGradesTable();
    }
}


// ====================================================
// ADMIN CONTROLLERS
// ====================================================

function renderAdminOverview() {
    const students = DB.getStudents();
    const courses = DB.getCourses();
    const mentors = DB.getMentors();
    const notices = DB.getNotices();

    document.getElementById('admin-stat-students').textContent = students.length;
    document.getElementById('admin-stat-courses').textContent = courses.length;
    document.getElementById('admin-stat-mentors').textContent = mentors.length;
    document.getElementById('admin-stat-notices').textContent = notices.length;

    // Load recent bulletins onto Admin Overview
    const listEl = document.getElementById('admin-overview-notices');
    if (notices.length === 0) {
        listEl.innerHTML = '<p style="font-style:italic; color:var(--text-muted);">No announcements posted yet.</p>';
        return;
    }

    listEl.innerHTML = notices.slice(0, 3).map(n => `
        <div class="notice-item">
            <div class="notice-item-header">
                <span><i class="far fa-user"></i> Sender: ${n.author}</span>
                <span><i class="far fa-calendar"></i> ${n.date}</span>
            </div>
            <h4>${n.title}</h4>
            <p>${n.content}</p>
        </div>
    `).join('');
}

function renderAdminCoursesManager() {
    const courses = DB.getCourses();
    const tbody = document.getElementById('admin-courses-table-body');

    if (courses.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; font-style:italic; color:var(--text-muted);">No courses listed.</td></tr>';
        return;
    }

    tbody.innerHTML = courses.map(c => `
        <tr>
            <td>
                <strong>${c.title}</strong>
                <div style="font-size:0.75rem; color:var(--text-muted); max-width:280px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${c.description}</div>
            </td>
            <td>${c.duration}</td>
            <td><strong>${c.fee}</strong></td>
            <td>
                <button onclick="handleDeleteCourse('${c.id}')" class="btn btn-secondary" style="padding:0.4rem 0.8rem; font-size:0.8rem; color:#ef4444; border-color:#ef444430;">
                    Remove
                </button>
            </td>
        </tr>
    `).join('');
}

function handleAddCourse(event) {
    event.preventDefault();
    const title = document.getElementById('c-title').value;
    const duration = document.getElementById('c-duration').value;
    const fee = document.getElementById('c-fee').value;
    const syllabus = document.getElementById('c-syllabus').value;
    const description = document.getElementById('c-description').value;

    DB.addCourse(title, duration, fee, description, syllabus);
    showToast(`New Course Registered: ${title}`, 'success');
    document.getElementById('add-course-form').reset();
    renderAdminCoursesManager();
    renderAdminOverview();
}

function handleDeleteCourse(id) {
    if (confirm('Delete this course? It will remove notes and access pathways.')) {
        DB.removeCourse(id);
        showToast('Course unregistered.', 'info');
        renderAdminCoursesManager();
        renderAdminOverview();
    }
}

function renderAdminMentorsManager() {
    const mentors = DB.getMentors();
    const tbody = document.getElementById('admin-mentors-table-body');

    if (mentors.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; font-style:italic; color:var(--text-muted);">No mentors hired.</td></tr>';
        return;
    }

    tbody.innerHTML = mentors.map(m => `
        <tr>
            <td><strong>${m.name}</strong></td>
            <td>${m.subject}</td>
            <td>${m.email}</td>
            <td>
                <button onclick="handleDeleteMentor('${m.email}')" class="btn btn-secondary" style="padding:0.4rem 0.8rem; font-size:0.8rem; color:#ef4444; border-color:#ef444430;">
                    Dismiss
                </button>
            </td>
        </tr>
    `).join('');
}

function handleAddMentor(event) {
    event.preventDefault();
    const name = document.getElementById('m-name').value;
    const email = document.getElementById('m-email').value;
    const subject = document.getElementById('m-subject').value;
    const password = document.getElementById('m-password').value;

    const res = DB.addMentor(name, email, password, subject);
    if (res.success) {
        showToast(`Mentor Registered: ${name}`, 'success');
        document.getElementById('add-mentor-form').reset();
        renderAdminMentorsManager();
        renderAdminOverview();
    } else {
        showToast(res.message, 'error');
    }
}

function handleDeleteMentor(email) {
    if (confirm('Are you sure you want to dismiss this faculty mentor?')) {
        DB.removeMentor(email);
        showToast('Faculty mentor records removed.', 'info');
        renderAdminMentorsManager();
        renderAdminOverview();
    }
}

// Student Approval panel
function renderAdminStudentsManager() {
    const students = DB.getStudents();
    const tbody = document.getElementById('admin-students-table-body');

    if (students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; font-style:italic; color:var(--text-muted);">No students registered.</td></tr>';
        return;
    }

    tbody.innerHTML = students.map(s => {
        const isApproved = s.status === 'approved';
        return `
            <tr>
                <td><strong>${s.name}</strong></td>
                <td>${s.email}</td>
                <td>${s.course.split(' (')[0]}</td>
                <td>
                    <span class="badge-status ${s.status}">${s.status}</span>
                </td>
                <td><strong>${s.rollNo}</strong></td>
                <td>
                    ${isApproved ? `
                        <button onclick="handleRemoveStudent('${s.email}')" class="btn btn-secondary" style="padding:0.4rem 0.8rem; font-size:0.8rem; color:#ef4444; border-color:#ef444430;">
                            Remove
                        </button>
                    ` : `
                        <div style="display:flex; gap:0.5rem;">
                            <button onclick="handleApproveStudent('${s.email}')" class="btn btn-accent" style="padding:0.4rem 0.8rem; font-size:0.8rem;">
                                <i class="fas fa-check"></i> Approve
                            </button>
                            <button onclick="handleRemoveStudent('${s.email}')" class="btn btn-secondary" style="padding:0.4rem 0.8rem; font-size:0.8rem;">
                                Reject
                            </button>
                        </div>
                    `}
                </td>
            </tr>
        `;
    }).join('');
}

function handleApproveStudent(email) {
    const success = DB.approveStudent(email);
    if (success) {
        showToast('Student enrollment approved. Roll number allocated!', 'success');
        renderAdminStudentsManager();
        renderAdminOverview();
    }
}

function handleRemoveStudent(email) {
    if (confirm('Are you sure you want to reject/remove this student enrollment?')) {
        DB.rejectOrRemoveStudent(email);
        showToast('Student records removed from system.', 'info');
        renderAdminStudentsManager();
        renderAdminOverview();
    }
}

// Notice board bulletins
function renderAdminNoticesManager() {
    const notices = DB.getNotices();
    const tbody = document.getElementById('admin-notices-table-body');

    if (notices.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; font-style:italic; color:var(--text-muted);">No announcements posted yet.</td></tr>';
        return;
    }

    tbody.innerHTML = notices.map(n => `
        <tr>
            <td>${n.date}</td>
            <td><strong>${n.title}</strong></td>
            <td>
                <button onclick="handleDeleteNotice('${n.id}')" class="btn btn-secondary" style="padding:0.4rem 0.8rem; font-size:0.8rem; color:#ef4444; border-color:#ef444430;">
                    Delete
                </button>
            </td>
        </tr>
    `).join('');
}

function handleAddNotice(event) {
    event.preventDefault();
    const title = document.getElementById('n-title').value;
    const content = document.getElementById('n-content').value;

    DB.addNotice(title, content, 'SCI Administration');
    showToast('Campus announcement bulletin posted!', 'success');
    document.getElementById('add-notice-form').reset();
    renderAdminNoticesManager();
    renderAdminOverview();
}

function handleDeleteNotice(id) {
    if (confirm('Delete this bulletin from the notice board?')) {
        DB.removeNotice(id);
        showToast('Announcement deleted.', 'info');
        renderAdminNoticesManager();
        renderAdminOverview();
    }
}
