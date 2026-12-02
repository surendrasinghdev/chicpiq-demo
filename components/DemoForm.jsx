'use client';

import { useUI } from './Providers';

/** A form that only shows a demo toast on submit. */
export default function DemoForm({ message = 'This is a design demo. Nothing was sent.', className = '', children }) {
  const { toast } = useUI();
  return (
    <form className={className} noValidate onSubmit={(e) => { e.preventDefault(); toast(message); }}>
      {children}
    </form>
  );
}
