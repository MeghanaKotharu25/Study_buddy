// Redirect /personalities → /teaching-style for backward compatibility
import { redirect } from 'next/navigation';

export default function PersonalitiesRedirect() {
  redirect('/teaching-style');
}
