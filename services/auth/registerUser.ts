interface RegisterUserProps {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'creator' | 'business';
}

export async function registerUser({
  email,
  password,
  firstName,
  lastName,
  role,
}: RegisterUserProps): Promise<void> {
  console.log('Register user data:', { email, password, firstName, lastName, role });
}