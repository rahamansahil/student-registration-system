// Getting all form elements
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('studentName');
const idInput = document.getElementById('studentID');
const emailInput = document.getElementById('studentEmail');
const phoneInput = document.getElementById('contactNumber');
const classInput = document.getElementById('studentClass');
const addressInput = document.getElementById('studentAddress');
const clearBtn = document.getElementById('clearBtn');
const submitBtn = document.getElementById('submitBtn');
const tableContainer = document.getElementById('tableContainer');
const recordsCount = document.getElementById('recordsCount');
const clearAllBtn = document.getElementById('clearAllBtn');
const deleteModal = document.getElementById('deleteModal');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
const notification = document.getElementById('notification');

// Error elements
const nameError = document.getElementById('nameError');
const idError = document.getElementById('idError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');

// Storing     students data
let students = [];
let isEditing = false;
let editStudentId = null;

// Loading students from localStorage 
window.onload = function() {
    loadStudents();
    updateCount();
    showYear();
    
  
    form.addEventListener('submit', handleSubmit);
    clearBtn.addEventListener('click', clearForm);
    clearAllBtn.addEventListener('click', clearAllStudents);
    confirmDeleteBtn.addEventListener('click', deleteStudent);
    cancelDeleteBtn.addEventListener('click', closeModal);
    
    
    nameInput.addEventListener('input', validateName);
    idInput.addEventListener('input', validateId);
    emailInput.addEventListener('input', validateEmail);
    phoneInput.addEventListener('input', validatePhone);
};


// Loads students from localStorage
function loadStudents() {
    const saved = localStorage.getItem('students');
    if (saved) {
        students = JSON.parse(saved);
        showStudents();
    }
}

// Save students to localStorage
function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
}

// Handle form submission
function handleSubmit(event) {
    event.preventDefault();
    
    // Validate all fields
    if (!validateName() || !validateId() || !validateEmail() || !validatePhone()) {
        showMessage('Please fix errors in the form', 'error');
        return;
    }
    
    // checking if the student id already exist or not 
    if (!isEditing) {
        const existing = students.find(s => s.id === idInput.value.trim());
        if (existing) {
            idError.textContent = 'This ID already exists';
            showMessage('Student ID already exists', 'error');
            return;
        }
    }
    
    // Create student object
    const student = {
        name: nameInput.value.trim(),
        id: idInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        class: classInput.value.trim(),
        address: addressInput.value.trim()
    };
    
    if (isEditing) {
        // Update existing student
        const index = students.findIndex(s => s.id === editStudentId);
        if (index !== -1) {
            students[index] = student;
            showMessage('Student updated successfully', 'success');
        }
        isEditing = false;
        editStudentId = null;
        submitBtn.textContent = 'Register Student';
    } else {
        // Add new student
        students.push(student);
        showMessage('Student registered successfully', 'success');
    }
    
    // Update display and save
    saveStudents();
    showStudents();
    clearForm();
    updateCount();
}

// Clear form
function clearForm() {
    form.reset();
    clearErrors();
    isEditing = false;
    editStudentId = null;
    submitBtn.textContent = 'Register Student';
}

// removes all erors message from the form 
function clearErrors() {
    nameError.textContent = '';
    idError.textContent = '';
    emailError.textContent = '';
    phoneError.textContent = '';
}

// Displaying students details in table 
function showStudents() {
    if (students.length === 0) {
        tableContainer.innerHTML = '<p class="no-data">No students registered yet</p>';
        return;
    }
    
    let tableHTML = '<table>';
    tableHTML += `
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Class</th>
            <th>Actions</th>
        </tr>
    `;
    
    students.forEach(student => {
        tableHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.phone}</td>
                <td>${student.class || '-'}</td>
                <td class="actions">
                    <button class="action-btn edit-btn" onclick="editStudent('${student.id}')">Edit</button>
                    <button class="action-btn delete-btn" onclick="askDelete('${student.id}')">Delete</button>
                </td>
            </tr>
        `;
    });
    
    tableHTML += '</table>';
    tableContainer.innerHTML = tableHTML;
    
    // Adding scroll bar for table 
    const table = tableContainer.querySelector('table');
    if (table.offsetHeight > 400) {
        tableContainer.style.overflowY = 'scroll';
    } else {
        tableContainer.style.overflowY = 'auto';
    }
}

// Edit student
function editStudent(studentId) {
    const student = students.find(s => s.id === studentId);
    if (!student) return;
    
    nameInput.value = student.name;
    idInput.value = student.id;
    emailInput.value = student.email;
    phoneInput.value = student.phone;
    classInput.value = student.class || '';
    addressInput.value = student.address || '';
    
    isEditing = true;
    editStudentId = studentId;
    submitBtn.textContent = 'Update Student';
    
    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth' });
    clearErrors();
}

// Ask to delete student
function askDelete(studentId) {
    editStudentId = studentId;
    deleteModal.style.display = 'flex';
}

// Close modal
function closeModal() {
    deleteModal.style.display = 'none';
    editStudentId = null;
}

// Delete student
function deleteStudent() {
    if (!editStudentId) return;
    
    students = students.filter(s => s.id !== editStudentId);
    saveStudents();
    showStudents();
    updateCount();
    closeModal();
    showMessage('Student deleted successfully', 'success');
}

// Clear all students
function clearAllStudents() {
    if (students.length === 0) {
        showMessage('No students to clear', 'info');
        return;
    }
    
    if (confirm('Delete all students?')) {
        students = [];
        saveStudents();
        showStudents();
        updateCount();
        showMessage('All students cleared', 'success');
    }
}

// Update student count
function updateCount() {
    recordsCount.textContent = students.length;
}

// Show message
function showMessage(text, type) {
    notification.textContent = text;
    notification.className = 'notification ' + type;
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
    
    notification.style.display = 'block';
}

// Validation functions
function validateName() {
    const name = nameInput.value.trim();
    if (!name) {
        nameError.textContent = 'Name is required';
        return false;
    }
    if (!/^[A-Za-z\s]{2,}$/.test(name)) {
        nameError.textContent = 'Only letters and spaces allowed';
        return false;
    }
    nameError.textContent = '';
    return true;
}

function validateId() {
    const id = idInput.value.trim();
    if (!id) {
        idError.textContent = 'ID is required';
        return false;
    }
    if (!/^\d+$/.test(id)) {
        idError.textContent = 'Only numbers allowed';
        return false;
    }
    idError.textContent = '';
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();
    if (!email) {
        emailError.textContent = 'Email is required';
        return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = 'Invalid email format';
        return false;
    }
    emailError.textContent = '';
    return true;
}

function validatePhone() {
    const phone = phoneInput.value.trim();
    if (!phone) {
        phoneError.textContent = 'Phone is required';
        return false;
    }
    if (!/^\d{10,}$/.test(phone)) {
        phoneError.textContent = 'Must be at least 10 digits';
        return false;
    }
    phoneError.textContent = '';
    return true;
}