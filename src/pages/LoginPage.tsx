import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Navigate, useLocation } from 'react-router';
import { FormField } from '@/components/common/FormField';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useLogin } from '@/hooks/useLogin';
import { loginSchema, type LoginFormValues } from '@/schemas/loginSchema';
import { useAuthStore } from '@/stores/authStore';
import { controlClass } from '@/utils/form';

const DEMO_CREDENTIALS: LoginFormValues = { username: 'emilys', password: 'emilyspass' };

export function LoginPage() {
  useDocumentTitle('Вхід');
  const user = useAuthStore((s) => s.user);
  const notice = useAuthStore((s) => s.notice);
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/';

  const login = useLogin();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });
  
  if (user) return <Navigate to={from} replace />;

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-4">
        <h1 className="h3 mb-3">Вхід</h1>

        {notice === 'expired' && (
          <div className="alert alert-warning" role="status">
            Сесія завершилась. Увійдіть ще раз.
          </div>
        )}
        {login.isError && (
          <div className="alert alert-danger" role="alert">
            {login.error.message}
          </div>
        )}

        <form onSubmit={handleSubmit((values) => login.mutate(values))} noValidate>
          <FormField id="username" label="Логін" error={errors.username?.message}>
            <input
              id="username"
              className={controlClass(!!errors.username)}
              autoComplete="username"
              {...register('username')}
            />
          </FormField>
          <FormField id="password" label="Пароль" error={errors.password?.message}>
            <input
              id="password"
              type="password"
              className={controlClass(!!errors.password)}
              autoComplete="current-password"
              {...register('password')}
            />
          </FormField>
          <button type="submit" className="btn btn-primary w-100" disabled={login.isPending}>
            {login.isPending && (
              <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
            )}
            {login.isPending ? 'Входимо…' : 'Увійти'}
          </button>
        </form>

        <p className="small text-body-secondary mt-3 mb-0">
          Демо-користувач DummyJSON.{' '}
          <button
            type="button"
            className="btn btn-link btn-sm p-0 align-baseline"
            onClick={() => {
              setValue('username', DEMO_CREDENTIALS.username, { shouldValidate: true });
              setValue('password', DEMO_CREDENTIALS.password, { shouldValidate: true });
            }}
          >
            Підставити дані
          </button>
        </p>
      </div>
    </div>
  );
}
