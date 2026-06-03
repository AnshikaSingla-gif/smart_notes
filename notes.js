const params = new URLSearchParams(window.location.search);
const subject = params.get('subject') || 'Subject';

document.getElementById('subjectName').textContent = subject;

function generateNotes() {
    const btn = document.getElementById('genBtn');
    btn.textContent = 'Generating…';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    setTimeout(() => {
        let notes = '';

        if (subject === 'Python') {
            notes = 'Python is a high-level programming language used in AI, ML and Web Development. It is known for its simple syntax and readability.';
        } else if (subject === 'DBMS') {
            notes = 'DBMS is software used to store, manage and retrieve data efficiently from databases. It supports operations like insert, update, delete and query.';
        } else if (subject === 'DAA') {
            notes = 'Design and Analysis of Algorithms focuses on algorithm efficiency and complexity. It covers sorting, searching, dynamic programming and greedy methods.';
        } else if (subject === 'Software Engineering') {
            notes = 'Software Engineering is the systematic approach to design, development, testing and maintenance of software applications.';
        } else if (subject === 'ADSA') {
            notes = 'Advanced Data Structures and Algorithms covers trees, graphs, heaps, hashing and advanced sorting techniques for efficient problem solving.';
        } else if (subject === 'Operating System') {
            notes = 'An Operating System manages hardware and software resources, providing services like process management, memory management and file systems.';
        } else if (subject === 'Computer Networks') {
            notes = 'Computer Networks is the study of how computers communicate over wired or wireless connections using protocols like TCP/IP, HTTP and DNS.';
        } else {
            notes = 'Notes will be generated here based on your subject.';
        }

        document.getElementById('notesBox').style.display = 'block';
        document.getElementById('notesBox').innerHTML = `
            <h3>Generated Notes</h3>
            <p>${notes}</p>
        `;

        btn.textContent = 'Generate Notes';
        btn.style.opacity = '';
        btn.disabled = false;
    }, 1200);
}