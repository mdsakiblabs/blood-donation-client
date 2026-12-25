# BLOODLINE — Every Drop Matters ❤️

BLOODLINE is a blood donation platform designed to connect people who need blood with willing donors. It simplifies the process of finding donors, managing blood donation requests, and supporting the community through a centralized platform.

## ✨ Features

### Public Features

- Responsive landing page with information about blood donation.
- Browse available blood donation requests.
- Search for blood donors using blood group and location.
- View detailed donation request information.
- User registration and login.

### Authentication & User Management

- Secure email and password authentication powered by Better Auth.
- JWT-based API authentication.
- User profile management.
- Role-based access control.
- Support for Donor, Volunteer, and Admin roles.
- Account status management.

### Blood Donation Management

- Create blood donation requests.
- Automatically populate requester information.
- Select recipient district and upazila.
- View personal donation requests.
- Update and delete donation requests.
- Accept available donation requests.
- Manage request statuses.

### Dashboard

- Personalized dashboard.
- Donation activity statistics.
- Donation activity chart.
- Manage personal profile.
- Manage donation requests.
- Admin and volunteer management features.

### Funding

- Support the platform through donations.
- Stripe-powered payment checkout.
- View funding history.
- Payment success and cancellation pages.

### AI Chatbot

- AI-powered blood donation assistant.
- Get general information about blood donation.
- Learn about donor eligibility, preparation, and aftercare.

## 🛠️ Technology Stack

### Frontend

- **Framework:** Next.js 16 (App Router)
- **Library:** React 19
- **Styling:** Tailwind CSS 4
- **Authentication:** Better Auth
- **Icons:** Lucide React
- **Charts:** Recharts
- **Animations:** Framer Motion
- **Notifications:** Sonner
- **Bangladesh Location Data:** bd-geojson

### Backend & Services

- **Runtime:** Node.js
- **Server:** Express.js
- **Database:** MongoDB
- **Authentication:** Better Auth + JWT
- **Payments:** Stripe
- **AI:** Google Gemini API
- **Image Hosting:** ImgBB

## 📁 Project Structure

```text
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (public)/
│   │   ├── donors/
│   │   ├── requests/
│   │   └── page.jsx
│   ├── dashboard/
│   │   ├── funding/
│   │   ├── profile/
│   │   ├── requests/
│   │   └── users/
│   └── funding/
│       ├── success/
│       └── cancel/
│
├── components/
│   ├── dashboard/
│   ├── home/
│   └── shared/
│
├── features/
│   ├── auth/
│   ├── chatbot/
│   ├── dashboard/
│   ├── donations/
│   ├── donors/
│   ├── funding/
│   └── users/
│
├── lib/
├── services/
└── ...
```

The project follows a feature-based architecture to keep components, application logic, and shared resources organized and maintainable.

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js 20.9 or later
- npm
- Git
- A running BLOODLINE backend server

### 1. Clone the Repository

```bash
git clone https://github.com/mdsakiblabs/blood-donation-client.git
```

### 2. Navigate to the Project

```bash
cd blood-donation-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

| Variable                    | Description                       |
| --------------------------- | --------------------------------- |
| `NEXT_PUBLIC_API_URL`       | Base URL of the BLOODLINE backend |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ImgBB API key for image uploads   |

Replace the example values with your actual configuration.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Available Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the development server         |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server          |
| `npm run lint`  | Run ESLint                           |

## 🔗 Related Repository

**Backend Repository:**  
https://github.com/mdsakiblabs/blood-donation-server

The frontend communicates with the backend through REST API endpoints.

## 🔐 Security Notes

- Never commit `.env` or other files containing secret credentials.
- Keep backend secrets and API credentials on the server.
- Configure the backend's allowed origins before production deployment.
- Protect restricted operations with backend authentication and role-based authorization.

## 👨‍💻 Author

**Sakib Hasan**

GitHub: [@mdsakiblabs](https://github.com/mdsakiblabs)

---

<p align="center">
  Made with ❤️ to make blood donation easier and save lives.
</p>
