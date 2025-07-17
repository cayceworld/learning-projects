import React, {useContext} from 'react';


export enum Language {
  UA = 'ua',
  EN = 'en',
  PL = 'pl'
}

type LanguageContextType = {
  language: Language;
  switchLanguage: (lang: Language) => void;
}

export const LanguageContext = React.createContext<LanguageContextType>({
  language: Language.UA,
  switchLanguage: () => {
  }
})

export default function LanguageSwitcher() {
  const {language, switchLanguage} = useContext(LanguageContext);

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    if (e.target.value === Language.UA || e.target.value === Language.PL || e.target.value === Language.EN) {
      switchLanguage(e.target.value);
    }
  }

  return (
    <select value={language} onChange={handleChange}>
      <option value={Language.UA}>{Language.UA}</option>
      <option value={Language.EN}>{Language.EN}</option>
      <option value={Language.PL}>{Language.PL}</option>
    </select>
  )
}

export function WelcomeMessage() {
  const {language} = useContext(LanguageContext);

  let message;

  if (language === Language.UA) {
    message = 'Привіт';
  } else if (language === Language.EN) {
    message = 'Hello';
  } else {
    message = 'Cześć'
  }

  return (
    <div>{message}</div>
  )
}