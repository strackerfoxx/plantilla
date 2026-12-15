import ActivarCuenta from '../ActivarCuenta';
import AuthGuard from '@/components/AuthGuard';

export default async function ActivarCuentaTokenPage({ params }) {
  const { activationToken } = await params;
  return (
    <AuthGuard guestOnly>
      <ActivarCuenta activationToken={activationToken} />
    </AuthGuard>
  );
}
