import { Capacitor } from '@capacitor/core';
import { useAuth } from '@/contexts/AuthContext';
import { useUserRoles } from '@/hooks/useUserRoles';
import { canUseFullPractice } from '@/lib/distribution';

export default function useFullPracticeAccess() {
  const { user, authLoading } = useAuth();
  const { isAdmin, loading: rolesLoading } = useUserRoles(user?.id);
  const isNative = Capacitor.isNativePlatform();
  return {
    isNative,
    allowed: canUseFullPractice(isNative, isAdmin),
    loading: !isNative && (authLoading || Boolean(user && rolesLoading)),
  };
}
