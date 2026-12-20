import { useEffect, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMainContext } from './context';
import type { ApiMessageResponse, LoginFormData } from './types/auth';

const INITIAL_FORM_DATA: LoginFormData = {
  username: '',
  password: '',
};

export function Login() {
  const [formData, setFormData] = useState<LoginFormData>(INITIAL_FORM_DATA);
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
      const response = await fetch(`${backendURL}/signin`, {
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

      const userData = await checkUser();
      if (!userData) {
        setError('Login succeeded, but session could not be verified.');
        return;
      }

      navigate('/');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>AssetFlow - Login</h1>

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
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      {error && <p role="alert">{error}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing In...' : 'Sign In'}
      </button>

      <hr />
      <h2>New Here?</h2>
      <p>Sign up creates an employee account, admin roles assigned later.</p>
      <button type="button" onClick={() => navigate('/signup')}>
        Create Account
      </button>
    </form>
  );
}
