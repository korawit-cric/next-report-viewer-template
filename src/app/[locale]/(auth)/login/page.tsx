'use client';

import { Button } from '@/components/shadcn/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/shadcn/ui/card';
import { signIn } from 'next-auth/react';
import { useRouter } from '@/libs/next-intl';
import { ROUTES } from '@/routes';
import { FormWrapper } from '@/components/form/form-wrapper';
import { FormInput } from '@/components/form/form-input';
import { z } from 'zod';
import { Separator } from '@/components/shadcn/ui/separator';
import { useLoading } from '@/hooks/utils/use-loading';
import LogoIcon from '@/assets/icons/logo.svg';
// HEALTH CHECK
// import {
//   useGetGoogleAvailability,
//   useGetCredentialAvailability,
// } from '@/hooks/utils/service-availablity';

const LoginPage = () => {
  const router = useRouter();

  const { openLoadingToast, closeLoadingToast, openErrorToast } = useLoading();

  // const { data: isCredentialsAvailable } = useGetCredentialAvailability();
  // const { data: isGoogleAvailable } = useGetGoogleAvailability();

  const isCredentialsAvailable = true;
  const isGoogleAvailable = true;

  const handleGuestLogin = async () => {
    openLoadingToast();
    const result = await signIn('credentials', {
      redirect: false,
      email: 'guest', // Use a designated username for guest login
      password: 'guest', // Use a designated password for guest login
    });

    if (result?.error) {
      openErrorToast(`Guest login error: ${result.error}`);
    } else {
      closeLoadingToast();
      router.push(ROUTES.DATA_MAPPING);
    }
  };

  const handleGoogleSignIn = async () => {
    openLoadingToast();
    const result = await signIn('google', { callbackUrl: ROUTES.DATA_MAPPING });

    if (result?.error) {
      openErrorToast(`Google login error: ${result.error}`);
    } else {
      closeLoadingToast();
      router.push(ROUTES.DATA_MAPPING);
    }
  };

  const handleCredentialSignIn = async (form: LoginFormType) => {
    openLoadingToast();
    const result = await signIn('credentials', {
      redirect: false, // We control the redirection manually
      email: form.email,
      password: form.password,
    });

    if (result?.error) {
      openErrorToast(`Login error: ${result.error}`);
    } else {
      closeLoadingToast();
      router.push(ROUTES.DATA_MAPPING);
    }
  };

  const loginFormSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
  });

  type LoginFormType = z.infer<typeof loginFormSchema>;

  // Example of using localized validation schema
  //  const localizedLoginFormSchema =(t: (key: string) => string) =>  z.object({
  //   email: z.string().email(),
  //   password: z.string().min(6, t('translation.key')),
  // });

  // type LocalizedLoginFormType = z.infer<ReturnType<typeof localizedLoginFormSchema>>;

  return (
    <Card className='mx-auto max-w-sm'>
      <CardHeader className='px-8 pb-4'>
        <div className='flex items-center gap-2 py-4'>
          <LogoIcon className='h-8 w-8' />
          <p className='text-lg font-semibold bg-clip-text bg-gradient-to-br from-primary via-primary/70 to-black text-transparent'> D² Report</p>
        </div>

        <CardTitle className='text-2xl'>Login</CardTitle>
        <CardDescription>Select your login method below</CardDescription>
      </CardHeader>
      <CardContent>
        <FormWrapper<LoginFormType, typeof loginFormSchema>
          defaultValues={{
            email: 'demo@devvianto605.info',
            password: '12345678',
          }}
          schema={loginFormSchema}
          onSubmit={handleCredentialSignIn}
        >
          <div className='grid gap-2'>
            <FormInput
              disabled={!isCredentialsAvailable}
              label='Email'
              name='email'
              placeholder={'m@example.com'}
              type='email'
            />
            <FormInput
              disabled={!isCredentialsAvailable}
              label='Password'
              name='password'
              type='password'
            />
            <Button
              className='w-full'
              disabled={!isCredentialsAvailable}
              type='submit'
            >
              Login
            </Button>
            <Button
              className='w-full'
              disabled={!isCredentialsAvailable}
              type='button'
              variant='outline'
              onClick={() => router.push(ROUTES.REGISTRATION)}
            >
              Register
            </Button>
          </div>
        </FormWrapper>
        <div className='grid gap-2'>
          <Separator className='my-4' />
          <div>
            <Button
              className='w-full'
              disabled={!isGoogleAvailable}
              variant='outline'
              onClick={() => handleGoogleSignIn()}
            >
              Login with Google
            </Button>
          </div>
          {/* <div className='mt-2 text-center text-sm text-red-500'>
            * To use the app as full-stack app with credential/google auth,
            database and env are required to be set up.
          </div> */}
        </div>
        <div className='mt-4 text-center text-sm'>
          or use local storage and client store instead,
          <div
            className='underline cursor-pointer font-semibold'
            onClick={() => handleGuestLogin()}
          >
            Login as a guest.
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
export default LoginPage;
