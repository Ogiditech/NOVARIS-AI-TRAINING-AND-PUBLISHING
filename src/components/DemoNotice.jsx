import { Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isDemo } from '../data/siteMode';

export default function DemoNotice() {
  const { t } = useApp();
  if (!isDemo) return null;
  return (
    <p role="note" data-demo-notice className="mb-5 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-sm text-ink">
      <Info size={16} className="mt-0.5 shrink-0 text-gold" /> <span>{t('demo.notice')}</span>
    </p>
  );
}
