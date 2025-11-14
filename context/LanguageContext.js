import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en'); // default English

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLang = await AsyncStorage.getItem('appLanguage');
        if (savedLang) setLanguage(savedLang); 
      } catch (err) {
        console.log('Error loading language:', err);
      }
    };
    loadLanguage();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('appLanguage', language).catch(err =>
      console.log('Error saving language:', err)
    );
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
