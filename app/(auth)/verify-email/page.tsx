'use client';

export default function VerifyEmail() {
  return (
    <>
      <h2 className="text-2xl font-bold text-center mb-2">Verify Your Email</h2>
      <p className="text-center text-gray-600 mb-6">
        Check your email for a verification link to complete your registration
      </p>

      <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg text-center">
        <p className="text-gray-700">
          If you don't see the email, check your spam folder or{' '}
          <button className="text-blue-600 font-semibold hover:text-blue-700">
            request a new verification link
          </button>
        </p>
      </div>
    </>
  );
}
