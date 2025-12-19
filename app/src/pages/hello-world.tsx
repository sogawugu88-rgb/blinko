import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { api } from '@/lib/trpc';

interface CurrentUser {
  id: number;
  name: string;
  nickname: string;
  role: string;
  image: string | null;
  loginType: string;
}

const HelloWorldPage = () => {
  const { t } = useTranslation();
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadUser = async () => {
      try {
        const data = await api.users.me.query();
        if (isMounted) {
          setUser(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadUser();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="text-xl font-semibold">{t('hello-world')}</div>
      <div className="text-sm text-desc">
        {t('hello-world-description')}
      </div>

      <div className="rounded-xl border border-default-200 bg-background p-4 shadow-sm">
        {isLoading && <div className="text-sm text-desc">{t('loading')}</div>}
        {!isLoading && error && (
          <div className="text-sm text-danger">{error}</div>
        )}
        {!isLoading && !error && user && (
          <div className="flex flex-col gap-2 text-sm">
            <div>
              <span className="font-medium">ID:</span> {user.id}
            </div>
            <div>
              <span className="font-medium">{t('name')}:</span> {user.name}
            </div>
            <div>
              <span className="font-medium">{t('nickname')}:</span> {user.nickname}
            </div>
            <div>
              <span className="font-medium">{t('role')}:</span> {user.role}
            </div>
            <div>
              <span className="font-medium">{t('login-type')}:</span> {user.loginType}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HelloWorldPage;
