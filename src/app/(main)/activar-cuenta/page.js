import ActivarCuenta from './ActivarCuenta';
import AuthGuard from '@/components/AuthGuard';

export default function ActivarCuentaPage() {
  return (
    <AuthGuard guestOnly>
      <ActivarCuenta />
    </AuthGuard>
  );
}
