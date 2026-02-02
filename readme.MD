# Student Registration System

Hey there! This is my student registration system project that I built as part of my web development assignment. It's a simple but functional system where you can add, edit, and delete student records. All the data gets saved in your browser, so it stays even if you refresh the page!

## What It Does

-  Add Students: Fill out a form to register new students
-  Edit Students: Update student information if something changes  
-  Delete Students: Remove students from the system
-  Save Automatically: All data saves to your browser's storage
-  Form Validation: Makes sure you enter valid information
-  Works Everywhere: Looks good on phones, tablets, and computers

## How to Use It

1. Download all the files or open `index.html` directly in your browser
2. Fill in the student details in the form:
   - Name (letters only)
   - ID (numbers only)
   - Email (proper email format)
   - Phone (10+ digits)
   - Class (optional)
   - Address (optional)
3. Click "Register Student" to save
4. To edit a student, click the "Edit" button next to their name
5. To delete, click "Delete" (it will ask you to confirm)
6. That's it! The data saves automatically

## Files in This Project

I kept it simple with just 4 files:

- `index.html` - The main page with the form and table
- `style.css` - All the styling to make it look nice
- `script.js` - All the JavaScript for making it work
- `README.md` - This file explaining everything

## How I Built It

### HTML Structure
I created a simple form with input fields for all the student information. Below that, there's a table to show all registered students. I used semantic HTML tags like `<header>`, `<main>`, `<section>`, and `<footer>` to make it accessible.

### CSS Styling
I used basic CSS with Flexbox and Grid for layout. The design is responsive - it changes based on your screen size. On phones, everything stacks vertically, while on computers the form and table sit side by side.

### JavaScript Magic
This is where most of the work happens:

1. Local Storage: I used `localStorage` to save data so it doesn't disappear when you refresh
2. Form Validation: Each field checks your input as you type and shows errors if needed
3. CRUD Operations: You can Create, Read, Update, and Delete student records
4. Edit Mode: When you click edit, the form fills with that student's data and the button changes to "Update"
5. Delete Confirmation: A popup asks if you're sure before deleting

## Challenges I Faced

1. Keeping Data After Refresh: At first, all data would disappear when I refreshed. I solved this by saving to `localStorage` after every change.

2. Edit vs Add Mode: I needed to track whether we're editing an existing student or adding a new one. I used a variable `isEditing` that switches between true/false.

3. Duplicate IDs: The system checks if a student ID already exists when adding new students, but allows it when editing (since you're editing that same student).

4. Responsive Table: On small screens, the table gets a scrollbar so you can still see all the information.

## Validation Rules

- Name: Only letters and spaces, at least 2 characters
- ID: Only numbers, no letters or symbols
- Email: Must have @ symbol and a domain (like .com)
- Phone: At least 10 digits, only numbers
- Class & Address: These are optional fields

## Setting Up on GitHub

Here are the steps I followed to put this on GitHub:

```bash
# First, initialize a new git repository
git init

# Add and commit the HTML file
git add index.html
git commit -m "Created the main HTML page with registration form"

# Add and commit the CSS file  
git add style.css
git commit -m "Added CSS styling for responsive design"

# Add and commit the JavaScript file
git add script.js
git commit -m "Added JavaScript with local storage and validation"

# Add and commit this README file
git add README.md
git commit -m "Added project documentation and instructions"

# Connect to GitHub (replace with your actual link)
git remote add origin https://github.com/your-username/student-registration.git

# Push everything to GitHub
git branch -M main
git push -u origin main
```

## Testing the System

I tested it on:
-  Chrome (Windows & Android)
-  Different screen sizes (phone, tablet, desktop)

Everything works as expected! The form validation catches mistakes, edits wo
- Responsive web design principles
- Git and GitHub workflow

## Final Thoughts

This was a fun project to build! It started simple but grew as I added more features. The hardest part was making sure all the different pieces (adding, editing, deleting, saving) worked together properly. I'm happy with how it turned out - it's simple but does everything it needs to do.rk properly, and data stays saved.

## What I Learned

Building this project helped me understand:
- How to use localStorage for data persistence
- Form validation techniques
- DOM manipulation with JavaScript

