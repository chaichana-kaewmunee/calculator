export type Language = "en" | "th";

export const translations = {
  en: {
    history: "History",
    clearHistory: "Clear history",
    deleteRecord: "Delete record",
    reuse: "Reuse",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Copy failed",
    theme: "Theme",
    language: "Language",
    light: "Light",
    dark: "Dark",
    english: "English",
    thai: "Thai",
  },
  th: {
    history: "ประวัติ",
    clearHistory: "ล้างประวัติ",
    deleteRecord: "ลบรายการ",
    reuse: "นำกลับมาใช้",
    copy: "คัดลอก",
    copied: "คัดลอกแล้ว",
    copyFailed: "คัดลอกไม่สำเร็จ",
    theme: "ธีม",
    language: "ภาษา",
    light: "สว่าง",
    dark: "มืด",
    english: "อังกฤษ",
    thai: "ไทย",
  },
} as const;
