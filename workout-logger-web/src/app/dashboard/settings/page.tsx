import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Scrollable from "@/components/Scrollable";
import Main from "@/components/Main";
import MenuCard from "@/components/MenuCard";
import MenuLink from "@/components/MenuLink";
import { UserToken } from "@/lib/interface";
import { getUser } from "@/lib/auth";
import { cookies } from "next/headers";
import Image from 'next/image'
import { redirect } from "next/navigation";

export default async function SettingsPage() {
    const token = (await cookies()).get('token')?.value || '';
    const profile: UserToken = getUser(token);

    const { version } = require('../../../../package.json');

    return (
        <>
            <Header />
            <Scrollable>
                <Hero>
                    <div className="flex max-w-screen-md mx-auto gap-4">
                        {
                            profile?.picture &&
                                <Image src={ profile.picture } width={60} height={60} className="rounded-full" alt="Profile picture" />
                        }
                        <div className="flex-1 flex flex-col justify-center">
                            <h2 className="mt-0 mb-1 text-xl font-bold max-w-screen-md">{ profile?.name }</h2>
                            <p className="text-[.675rem]">ID: { profile?.sub }</p>
                        </div>
                    </div>
                </Hero>
                <Main>
                    {
                        profile.roles == "ROLE_ADMIN" &&
                            <MenuCard>
                                <MenuLink link="/dashboard/settings/exercise-database" title="Manage Exercises" />
                                <MenuLink link="/dashboard/settings/manage-users" title="Manage Users" />
                            </MenuCard>
                    }
                    {
                        profile.roles !== "ROLE_DEMO" &&
    	                    <MenuCard>
                                <MenuLink link="/dashboard/settings/delete-account/" title="Delete Account" />
                            </MenuCard>
                    }

                    <p className="max-w-screen-md mx-auto text-center text-sm text-white/50">Version { version }</p>
                </Main>
                <div className="px-6 mb-6">
                    <a href="/api/auth/logout" className="rounded-xl bg-white/5 text-destructive text-md text-center py-3 my-4 block w-full max-w-screen-md mx-auto">Log Out</a>
                </div>
            </Scrollable>
            <Footer />
        </>
    );
}