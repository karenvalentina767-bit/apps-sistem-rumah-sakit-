# Smart Hospital SIMRS (Sistem Informasi Manajemen Rumah Sakit)

A comprehensive frontend interface for a Smart Hospital system, integrating a Gemini-powered AI Coordinator for patient registration and operational efficiency, built in accordance with BLU accounting standards (KMK No. 1981/2010).

## Features

- **Dashboard Ops**: Real-time visualization of operational efficiency and patient flow using Recharts.
- **AI Coordinator**: A context-aware chatbot powered by Google Gemini (2.5 Flash) that handles:
  - New patient pre-registration.
  - General inquiries (hours, locations).
  - Sensitive Data Protection (SDP) compliance warnings.
- **Patient Registration Module**: Placeholder for EMR integration.
- **Finance & BLU**: Placeholder for BLU financial reporting.

## Tech Stack

- **Framework**: React 19 (No-build setup via ESM.sh)
- **Styling**: Tailwind CSS
- **AI**: Google GenAI SDK (Gemini 1.5/2.5)
- **Icons**: Lucide React
- **Charts**: Recharts

## Setup & Running

This project is designed to run directly in a browser or via a simple static file server, leveraging ES Modules and Import Maps.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/smart-hospital-simrs.git
   ```

2. **Environment Configuration**:
   The application requires a Google Gemini API Key.
   - If running in a development environment that supports `process.env` injection (like Vite, Webpack, or StackBlitz), ensure `API_KEY` is set.
   - If running locally, you may need to configure the `geminiService.ts` to use your key (Note: Never commit hardcoded keys to GitHub).

3. **Serve the app**:
   You can use any static file server. For example:
   ```bash
   npx serve .
   ```
   Open `http://localhost:3000` in your browser.

## Compliance

This system adheres to:
- **Medical Privacy**: The AI is instructed strictly NOT to process sensitive clinical data (diagnosis, detailed history) in the chat interface.
- **BLU Accounting**: Financial dashboards are designed to reflect accrual-based accounting standards.

## License

MIT
