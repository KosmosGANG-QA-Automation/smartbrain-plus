import PackCover from './PackCover.jsx';
import BookCover from './BookCover.jsx';
// Паки — яркие обложки с логотипами языков; отдельные книги — сцены «IDE» и «хакер» (или своя картинка)
export default function Cover({ p, className = '', compact }) {
  return p.type === 'pack' ? <PackCover p={p} className={className} compact={compact} /> : <BookCover p={p} className={className} />;
}
