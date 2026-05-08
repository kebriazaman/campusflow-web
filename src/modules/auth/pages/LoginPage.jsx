

import React from 'react';
import { InputField } from '../../../shared/components/ui/InputField';
import { AppButton } from '../../../shared/components/ui/AppButton';
import { useForm } from 'react-hook-form';
import { loginSchema } from '../schema/loginSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { loginUser } from '../services/auth.api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../shared/hooks/use.auth';

export const LoginPage = () => {

  const navigate = useNavigate();
  const { login, user } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema)
  });


  const onLogin = async (data) => {
    try {

      const response = await loginUser(data);
      
      login(response);

      const userRole = user?.role

      
      if (userRole === 'super_admin' || userRole === 'admin') {
        navigate('/campusflow/dashboard');
      } else if (userRole === 'teacher') {
        navigate('/campusflow/classes');
      } else if (userRole === 'student') {
        navigate('/campusflow/my-classes');
      }

      toast.success('Login Successful');

    } catch (e) {
      console.log(e);
      toast.error(e.message)
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-card bg-surface p-8 shadow-xl border border-border">
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">Login</h1>

        <form className="space-y-5" onSubmit={handleSubmit(onLogin)}>

          <InputField
            id="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            error={errors.email?.message}
            {...register('email')}
          />

          <InputField
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            error={errors.password?.message}
            {...register('password')}
          />


          <AppButton
            type="submit"
            text={isSubmitting ? "Logging in..." : "Login"}
            disabled={isSubmitting}
            className="w-full bg-blue-500 text-white hover:bg-blue-600"
          />
        </form>
      </div>
    </div>
  );
}
