

import React from 'react';
import { InputField } from '../../../shared/components/ui/InputField';
import { AppButton } from '../../../shared/components/ui/AppButton';
import { useForm } from 'react-hook-form';
import { loginSchema } from '../schema/loginSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';

export const LoginPage = () => {

  const { register, handleSubmit, formState: { isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema)
  });


  const onLogin = async (data) => {
    try {
      console.log("Request sent:", data);

      // 🔥 Fake API call (2 seconds delay)
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // simulate success or failure
          if (data.email === "test@test.com" && data.password === "123456") {
            resolve({ message: "Login successful" });
          } else {
            reject(new Error("Invalid credentials"));
          }
        }, 2000);
      });

      toast.success('Login Successful');

    } catch (e) {
      toast.error(e.message)
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Login</h1>

        <form className="space-y-5" onSubmit={handleSubmit(onLogin)}>

          <InputField
            id="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            {...register('email')}
          />

          <InputField
            id="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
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
