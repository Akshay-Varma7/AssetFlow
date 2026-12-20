import { useEffect, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMainContext } from './context';
import type { ApiMessageResponse, AuthFormData } from './types/auth';

const INITIAL_FORM_DATA: AuthFormData = {
  username: '',
  email: '',
  password: '',
};

export function SignUp() {
  const [formData, setFormData] = useState<AuthFormData>(INITIAL_FORM_DATA);
  const {
    backendURL,
    error,
    setError,
    isSubmitting,
    setIsSubmitting,
    checkUser,
  } = useMainContext();
  const navigate = useNavigate();

  useEffect(() => {
    setError(null);
    checkUser({ redirectOnSuccess: true });
  }, [checkUser, setError]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.currentTarget;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(`${backendURL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      const data: ApiMessageResponse = await response.json();

      if (!response.ok) {
        setError(data.message);
        return;
      }

      navigate('/signin');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>AssetFlow - Register Now</h1>

      <div>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="none"
          value={formData.username}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      {error && <p role="alert">{error}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creating Account...' : 'Create Account'}
      </button>

      <hr />
      <p>Already have an account?</p>
      <button type="button" onClick={() => navigate('/signin')}>
        Sign In
      </button>
    </form>
  );
}
