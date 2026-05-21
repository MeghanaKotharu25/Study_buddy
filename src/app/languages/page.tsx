// Redirect /languages → /subjects for backward compatibility
import { redirect } from 'next/navigation';

export default function LanguagesRedirect() {
  redirect('/subjects');
}
