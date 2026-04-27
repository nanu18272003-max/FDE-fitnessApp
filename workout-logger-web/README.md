# FitLogR - Premium Fitness Analytics & AI Coach 🚀

![FitLogR Banner](fitlogr-banner.jpg)

**FitLogR** is a state-of-the-art fitness platform designed for high-performance athletes and data enthusiasts. It combines deep analytical insights with a personalized AI Coach powered by **Gemini 2.5 Flash** to help you crush your fitness goals.

## ✨ Key Features

- **📊 Advanced Analytics Dashboard:** Real-time visualization of your muscle focus, volume progression, and duration trends.
- **🤖 Elite AI Coach:** A persistent, conversational AI that remembers your workout history and provides actionable, safe, and motivating feedback.
- **💎 Premium UI/UX:** A sleek, glassmorphic dark-mode interface optimized for mobile and desktop.
- **📅 Stylized History:** Comprehensive tracking of every exercise, set, and rep with beautiful data-rich cards.
- **🔒 Privacy First:** Local-first data management with secure AI integration.

## 🚀 Tech Stack

- **Frontend:** Next.js 15+ (App Router)
- **Styling:** Tailwind CSS + Glassmorphism
- **AI Engine:** Google Gemini 2.5 Flash
- **Data Viz:** Recharts
- **Language:** TypeScript

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/nanu18272003-max/FDE-fitnessApp.git
   cd workout-logger-web
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory and add your Gemini API Key:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the app:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see FitLogR in action.

## 📁 Project Structure

- `src/app/dashboard`: Core application views (Home, History, Coach AI).
- `src/components`: Premium UI components (Charts, AI Chat, Nav).
- `src/lib`: Data processing logic, mock database, and AI configuration.

---
Developed with ⚡ by **Anurag**