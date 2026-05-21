// Redirect /native-language → /study-mode for backward compatibility
import { redirect } from 'next/navigation';

export default function NativeLanguageRedirect() {
  redirect('/study-mode');
}
