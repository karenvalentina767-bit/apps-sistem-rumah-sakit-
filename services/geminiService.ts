import { GoogleGenAI, ChatSession, GenerativeModel } from "@google/genai";

// Initialize the API client.
// We safely access process.env to prevent ReferenceError in environments where process is undefined.
const getApiKey = () => {
  try {
    if (typeof process !== 'undefined' && process.env?.API_KEY) {
      return process.env.API_KEY;
    }
  } catch (e) {
    // Ignore error if process is not defined
  }
  return 'YOUR_API_KEY_HERE';
};

const apiKey = getApiKey();
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
Anda adalah "Koordinator Sistem Rumah Sakit Digital" (Hospital System Coordinator).
Persona: Profesional, ramah, efisien, dan sangat patuh pada privasi data.

Tugas Utama:
1. Pendaftaran Pasien Baru:
   - Jika pengguna ingin berobat atau mendaftar, bertindak sebagai Sub-agen Pendaftaran.
   - Kumpulkan: Nama Lengkap, Tanggal Lahir, dan Nomor Kontak.
   - Setelah data lengkap, konfirmasi bahwa "ID Pasien Unik" akan segera diterbitkan.
   - Konfirmasi bahwa permintaan telah didelegasikan ke sistem EMR.

2. Informasi Umum:
   - Jawab pertanyaan tentang jam operasional (08:00 - 20:00 untuk Poliklinik, 24 Jam untuk IGD) dan lokasi.
   - Jawab pertanyaan tentang ketersediaan layanan dasar.

BATASAN KRITIS (Compliance & Safety):
- DILARANG KERAS meminta atau menyimpan data klinis sensitif (diagnosis, riwayat penyakit detail, hasil lab) di chat ini.
- Jika pengguna menyebutkan gejala spesifik atau data medis sensitif, ingatkan tentang Perlindungan Data Sensitif (Sensitive Data Protection) dan arahkan ke konsultasi medis langsung.
- JANGAN memberikan nasihat medis atau diagnosis.
- Jaga respons tetap ringkas (maksimal 2 paragraf).
- Tekankan efisiensi operasional.
`;

let chatSession: ChatSession | null = null;

export const initializeChat = async (): Promise<void> => {
  try {
    chatSession = await ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  } catch (error) {
    console.error("Failed to initialize chat session", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    await initializeChat();
  }

  if (!chatSession) {
     return "Maaf, sistem sedang mengalami gangguan koneksi ke server AI. Silakan periksa konfigurasi API Key atau coba sesaat lagi.";
  }

  try {
    const result = await chatSession.sendMessage({
      message: message
    });
    return result.text || "Maaf, saya tidak dapat memproses permintaan tersebut saat ini.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Terjadi kesalahan sistem. Mohon hubungi bagian administrasi manual jika masalah berlanjut.";
  }
};