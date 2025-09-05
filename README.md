# Advanced MERN Authentication

A full-featured authentication system built with the MERN stack (MongoDB, Express, React, Node.js).
This project includes **email verification, password recovery, welcome emails, JWT authentication, and protected routes** — making it a production-ready auth flow.

---

## 🚀 Features
- User registration with email verification
- Secure login with JWT
- Password recovery & reset functionality
- Welcome email on successful registration
- Logout & session handling
- Protected routes for authenticated users
- Responsive frontend with React
- Deployment-ready configuration

---

## 🛠️ Tech Stack
- **Frontend:** React, TailwindCSS, Zustand
- **Backend:** Node.js, Express.js, JWT, Mailtrap
- **Database:** MongoDB with Mongoose
- **Deployment:** Vercel (frontend), Render (backend)

---

## 📂 Project Structure
```
/client   → React frontend
/server   → Express backend
```

---

## ⚡ Installation

1. Clone the repository
   ```bash
   git clone https://github.com/rohit-err/mern-auth-app.git
   cd mern-auth-app
   ```

2. Install dependencies
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

3. Set up environment variables in a `.env` file inside `server/`:
   ```env
   MONGO_URI=your_mongo_db_uri
   JWT_SECRET=your_secret_key
   MAILTRAP_USER=your_mailtrap_user
   MAILTRAP_PASS=your_mailtrap_pass
   ```

4. Run the backend
   ```bash
   cd server
   npm run dev
   ```

5. Run the frontend
   ```bash
   cd client
   npm start
   ```

---

## 📸 Screenshots
<img width="1907" height="866" alt="Screenshot 2025-09-05 161650" src="https://github.com/user-attachments/assets/73421027-2d37-4eac-8bf5-24db30e64379" />
<img width="1912" height="865" alt="Screenshot 2025-09-05 161753" src="https://github.com/user-attachments/assets/9afc4394-a819-4518-9ea7-20aef087f709" />
<img width="1910" height="855" alt="Screenshot 2025-09-05 162426" src="https://github.com/user-attachments/assets/2c3d7a18-5414-4991-8d3a-796e2be2ab95" />

---

## 👤 Author
Made with ❤️ by [rohit-err](https://github.com/rohit-err)
