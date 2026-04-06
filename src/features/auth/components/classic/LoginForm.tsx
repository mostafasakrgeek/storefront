'use client';

import { useLogin } from '../../hooks/useLogin';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/shared/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';

export function LoginForm() {
  const { emailInputProps, passwordInputProps, onSubmit, submitting } = useLogin();

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Enter your email and password.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              {...emailInputProps}
              required
              autoComplete="email"
              placeholder="Please enter your email"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="login-password">Password</Label>
            <Input
              id="login-password"
              type="password"
              {...passwordInputProps}
              required
              autoComplete="current-password"
              placeholder="Please enter your password"
            />
          </div>

          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? 'Logging in…' : 'Login'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
