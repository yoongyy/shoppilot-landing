import { Metadata } from 'next';
import SignupForm from './SignupForm';

export const metadata: Metadata = {
  title: 'Sign Up | ShopPilot',
  description: 'Create your ShopPilot account',
};

export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Create an account</h1>
          <p className="text-gray-500">Get started with ShopPilot</p>
        </div>
        <SignupForm />
      </div>
    </main>
  );
}