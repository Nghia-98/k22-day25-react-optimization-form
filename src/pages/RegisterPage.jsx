import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '../schemas/registerSchema';

function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    console.log({data})
    // Giả lập chờ 2 giây gửi API
    await new Promise((resolve) => setTimeout(resolve, 2000));
    alert('Đăng ký thành công!');
  };

  return (
    <div className="mx-auto max-w-md rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-gray-900">Đăng ký tài khoản</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className="w-full rounded-xl bg-gray-50 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {errors.email && <p className='text-xs' style={{ color: 'red' }}>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">
            Mật khẩu
          </label>
          <input
            id="password"
            type="password"
            {...register('password')}
            className="w-full rounded-xl bg-gray-50 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {errors.password && <p className='text-xs' style={{ color: 'red' }}>{errors.password.message}</p>}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="mb-1 block text-sm font-medium text-gray-700">
            Nhập lại mật khẩu
          </label>
          <input
            id="confirmPassword"
            type="password"
            {...register('confirmPassword')}
            className="w-full rounded-xl bg-gray-50 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {errors.confirmPassword && (
            <p className='text-xs' style={{ color: 'red' }}>{errors.confirmPassword.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 
          text-xs font-semibold text-white shadow-md transition disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Đang xử lý...' : 'Đăng ký'}
        </button>
      </form>
    </div>
  );
}

export default RegisterPage;
