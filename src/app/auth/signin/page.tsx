
"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// Using inline SVGs for brand icons as lucide-react doesn't have them.
const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
        <title>Google</title>
        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12.293s5.56 12.293 12.173 12.293c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.173H12.48z" />
    </svg>
);


export default function SignInPage() {
    const { user, signInWithGoogle, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            router.push('/dashboard');
        }
    }, [user, router]);

    return (
        <Card className="w-full max-w-md shadow-2xl">
            <CardHeader className="text-center">
                <Link href="/" className="flex items-center justify-center gap-2 mb-4">
                    <GraduationCap className="h-8 w-8 text-primary" />
                </Link>
                <CardTitle className="text-2xl font-bold text-primary">Welcome Back</CardTitle>
                <CardDescription>Sign in to access your student dashboard.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button 
                    variant="outline" 
                    className="w-full justify-center transition-transform duration-200 hover:scale-105"
                    onClick={signInWithGoogle}
                    disabled={loading}
                >
                    <GoogleIcon className="h-5 w-5 mr-2" />
                    {loading ? 'Signing in...' : 'Sign in with Google'}
                </Button>
            </CardContent>
            <CardFooter className="flex flex-col text-center text-sm text-muted-foreground">
                <p>By signing in, you agree to our</p>
                <p>
                    <Link href="/terms" className="underline hover:text-primary">Terms of Service</Link> and <Link href="/privacy" className="underline hover:text-primary">Privacy Policy</Link>.
                </p>
            </CardFooter>
        </Card>
    );
}
