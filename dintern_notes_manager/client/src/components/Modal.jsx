import { useEffect, useRef } from 'react';

// Native dialog gives focus trapping and Escape handling
export default function Modal({ children, onClose, className = '' }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return <dialog ref={ref} className={className} onCancel={(e) => { e.preventDefault(); onClose(); }}>{children}</dialog>;
}
