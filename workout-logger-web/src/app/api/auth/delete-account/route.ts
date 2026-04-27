import { apiWithAuth } from '@/lib/api';
import { UserToken } from '@/lib/interface';
import { getUser } from '@/lib/auth';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {

    const token = (await cookies()).get('token')?.value || 'mock-token';
    const profile: UserToken = getUser(token);

    await apiWithAuth(token).delete(`/users/${profile.sub}`)

    const redirectURL = new URL('/', 'http://'+ request.headers.get('host'))
    
    return NextResponse.redirect(redirectURL, {
        headers: {
            'Set-Cookie': `token=; Path=/; max-age=0`,
        },
    })
}