import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyAdminToken } from '@/lib/auth';

export default async function QuotesAuthGuard({ children }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_token')?.value;

  const admin = token
    ? await verifyAdminToken(token)
    : null;

  if (!admin || admin.role !== 'admin') {
    redirect('/admin/login');
  }

  return children;
}