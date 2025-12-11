# Smart Hospital SIMRS (Sistem Informasi Manajemen Rumah Sakit)

A comprehensive frontend interface for a Smart Hospital system, integrating a Gemini-powered AI Coordinator for patient registration and operational efficiency, built in accordance with BLU accounting standards (KMK No. 1981/2010).

## Tech Stack

- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google GenAI SDK (@google/genai)
- **Charts**: Recharts
- **Icons**: Lucide React

## Development Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add your Gemini API Key:
   ```
   VITE_API_KEY=your_google_ai_studio_api_key_here
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

## Deployment Guide

### GitHub

1. Initialize git and commit your changes:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
2. Push to your repository.

### Netlify

1. Log in to Netlify and select "Add new site" -> "Import an existing project".
2. Connect to your GitHub repository.
3. **Build Settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. **Environment Variables**:
   - Go to "Site configuration" > "Environment variables".
   - Add a new variable named `VITE_API_KEY` with your actual Gemini API key value.
5. Click "Deploy".

## Compliance Note

This system adheres to:
- **Medical Privacy**: The AI is instructed strictly NOT to process sensitive clinical data (diagnosis, detailed history) in the chat interface.
- **BLU Accounting**: Financial dashboards are designed to reflect accrual-based accounting standards.

## License

MIT