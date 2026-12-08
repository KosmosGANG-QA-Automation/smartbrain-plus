import { siCplusplus, siPython, siSwift, siKotlin } from 'simple-icons';
// Логотипы паков. Для C# и Java в simple-icons нет — нарисованы вручную.
const fromSi = i => props => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d={i.path} /></svg>;
const CSharp = props => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path d="M12 1.5 21 6.75v10.5L12 22.5 3 17.25V6.75z" fill="currentColor" />
    <path d="M14.6 9.6a3.6 3.6 0 1 0 0 4.8" stroke="var(--cover-bg, #4b2bb0)" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M16.2 9.4v5.2M18.6 9.4v5.2M15.4 11h4M15.4 13h4" stroke="var(--cover-bg, #4b2bb0)" strokeWidth=".9" strokeLinecap="round" />
  </svg>
);
const Java = props => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M4.5 12h11v3.6A3.4 3.4 0 0 1 12.1 19H7.9a3.4 3.4 0 0 1-3.4-3.4z" fill="currentColor" fillOpacity=".15" />
    <path d="M15.5 13h1.6a2.2 2.2 0 0 1 0 4.4h-2" />
    <path d="M3.5 21.2h13" />
    <path d="M8 9.6c-1.4-1.4 1.4-2.2 0-4M12 9.6c-1.4-1.4 1.4-2.2 0-4" />
  </svg>
);
export const ICONS = { csharp: CSharp, cpp: fromSi(siCplusplus), python: fromSi(siPython), java: Java, swift: fromSi(siSwift), kotlin: fromSi(siKotlin) };
