import imgProgramming from '../assets/icons/cat-programming.jpg';
import imgDesign from '../assets/icons/cat-design.jpg';
import imgCyber from '../assets/icons/cat-cybersecurity.jpg';
import imgSystem from '../assets/icons/cat-system.jpg';
import imgAi from '../assets/icons/cat-ai.jpg';
import imgPdf from '../assets/icons/cat-pdf.jpg';

// Разделы сайта: первыми показываются на странице «Курсы» и на главной
export const SECTIONS = [
  { id: 'programming', img: imgProgramming, to: '/catalog?cat=programming', topics: ['C#', 'C++', 'Python', 'Java', 'Swift', 'Kotlin'] },
  { id: 'design', img: imgDesign, to: '/catalog?cat=design', topics: ['UI/UX', 'Figma', 'Web Design', 'Architecture'] },
  { id: 'cybersecurity', img: imgCyber, to: '/catalog?cat=cybersecurity', topics: ['Ethical Hacking', 'SOC', 'Threat Hunting', 'CISO'] },
  { id: 'systems', img: imgSystem, to: '/catalog?cat=systems', topics: ['Scalability', 'Databases', 'Interviews'] },
  { id: 'ai', img: imgAi, to: '/catalog?cat=ai', topics: ['Prompting', 'LLM', 'Few-shot', 'AI apps'] },
  { id: 'packs', img: imgPdf, to: '/catalog?type=pack', topics: ['C#', 'C++', 'Python', 'Java', 'Swift', 'Kotlin'],
    ru: 'Паки курсов', en: 'Course packs', ruDesc: 'Целые направления в одном наборе: от 3 до 10 книг по выгодной цене.', enDesc: 'Whole tracks in one bundle: from 3 to 10 books at a better price.' },
];
