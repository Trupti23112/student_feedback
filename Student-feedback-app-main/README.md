# 📘 Student Feedback Web Application

A **full-stack web application** where students can sign up, log in, submit feedback on courses, and manage their profiles.  
Admins can manage students, courses, and analyze feedback trends.

---

## 🚀 Features

### 🔐 Authentication & Authorization
- **Signup/Login** with email & password  
- Validations: email format, strong password (min 8 chars, 1 special char, 1 number)  
- **Password hashing** with `bcrypt`  
- **JWT-based authentication**  
- **Role-based access control (RBAC)** → Student & Admin  

---

### 📝 Feedback Module
**Students can:**
- Submit feedback (select course, rating `1–5`, and message)  
- View, edit, and delete their own feedback  

**Admins can:**
- View all feedbacks  
- Filter by course, rating, or student  
- Export feedback data to **CSV**  

---

### 👤 Profile Management
- Update profile details:  
  - Name, Phone, DOB, Address, Profile Picture (Cloudinary supported)  
  - Email (read-only)  
- Change password with validation  

---

### 📊 Admin Dashboard
- View total feedback count & student stats  
- Manage students (block/unblock/delete accounts)  
- Track **feedback trends** (average ratings per course)  
- Protected by **JWT + admin middleware**  

---

### 📚 Course Management (Admin Only)
- Add / Edit / Delete courses  
- Courses available for students to select during feedback  

---

## ⚡ Tech Stack
- **Frontend:** React / Next.js (or similar)  
- **Backend:** Node.js + Express  
- **Database:** MongoDB / PostgreSQL  
- **Auth:** JWT + bcrypt  
- **File Storage:** Cloudinary (for profile pictures)  

---

## 🏁 Getting Started
```bash
# Clone the repository
git clone https://github.com/your-username/your-repo.git

# Install dependencies
npm install

# Run the app (development)
npm run dev
