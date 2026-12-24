import { ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/constants';

// Opens the book's Selar page, where the buyer pays and downloads. Shows nothing until the book has a Selar link.
export default function BuyButton({ book, className = '', iconSize = 17 }) {
  const { t, currency } = useApp();
  if (!book.buyUrl) return null;
  const price = formatPrice(book.price, currency);
  return (
    <a href={book.buyUrl} target="_blank" rel="noopener noreferrer" className={`btn-primary ${className}`} data-buy={book.slug}>
      <ShoppingBag size={iconSize} /> {t('originals.buy')}{price && <span className="font-display font-bold">· {price}</span>}
    </a>
  );
}
