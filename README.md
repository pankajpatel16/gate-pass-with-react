
# Student Gate Pass Management System

This project is a **Student Gate Pass Management System** designed to manage gate pass requests digitally. It includes a **HOD Dashboard** for managing requests and a **Login Page** for authentication.

## Features

- **Login System**  
  - Login using email or enrollment number with a password.  
  - Supports HOD/admin login with predefined credentials.  
  - Redirects students to the gate pass request form and HODs to their dashboard.

- **HOD Dashboard**  
  - Displays all gate pass requests stored in `localStorage`.  
  - Allows HOD to approve or reject requests.  
  - Sends email notifications upon status updates using FormSubmit integration.

- **Email Notifications**  
  - Automated email sent to students when their request is approved or rejected.

- **Local Storage Data Handling**  
  - Stores student requests and credentials in `localStorage`.  
  - Supports updating request status dynamically.

## Files Included

- `login Page.html` – Login interface for students and HOD.  
- `hod dashboard.html` – HOD dashboard to manage student requests.  

## HOD/Admin Login Credentials

- **Email**: `pankajpatel221175@acropolis.in`  
- **Password**: `acro@123`

## How to Run

1. Download or clone the repository.
2. Open `login Page.html` in your browser.
3. Use the HOD/admin credentials or a student account (stored in `localStorage`) to log in.
4. After student login, request forms will save data in `localStorage`.  
   After HOD login, the dashboard will display and manage these requests.

## Technologies Used

- **HTML5**  
- **Tailwind CSS**  
- **JavaScript (Vanilla)**  
- **FormSubmit** for email notifications  

## Future Enhancements

- Database integration (MySQL/MongoDB) for real-time data storage.  
- Backend (Node.js/Express) for authentication and email management.  
- Responsive UI improvements.  
