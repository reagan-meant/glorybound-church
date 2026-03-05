import { LoginForm } from '@/modules/auth/components/login-form';
import { getCurrentUser } from '@/modules/auth/lib/session';
import { redirect } from 'next/navigation';

export default async function LoginPage() {
    const user = await getCurrentUser();
    if (user) {
        redirect('/');
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="w-full max-w-md p-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                        GloryBound
                    </h1>
                    <p className="text-muted-foreground mt-2">Sign in to your account</p>
                </div>
                <LoginForm />
            </div>
        </div>
    );
}
