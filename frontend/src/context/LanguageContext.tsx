import { createContext, useContext, ReactNode } from "react";
import en from "../i18n/en";

// --- Interfaces ---

interface LanguageContextValue {
  lang: string;
  t: (key: string) => string;
}

interface LanguageProviderProps {
  children: ReactNode;
}

// --- Context ---

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const translations = en as Record<string, unknown>;

  const t = (key: string): string => {
    const result = key.split(".").reduce<unknown>(
      (obj, k) => {
        if (obj !== null && obj !== undefined && typeof obj === "object") {
          return (obj as Record<string, unknown>)[k];
        }
        return undefined;
      },
      translations
    );
    return (typeof result === "string" ? result : key);
  };

  return (
    <LanguageContext.Provider value={{ lang: "en", t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
