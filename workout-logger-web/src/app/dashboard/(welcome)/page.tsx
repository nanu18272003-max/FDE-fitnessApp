import Box from "@/components/Box";
import BoxItem from "@/components/BoxItem";
import Card from "@/components/Card";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Scrollable from "@/components/Scrollable";
import Main from "@/components/Main";
import { apiWithAuth } from "@/lib/api";
import { User, LastWorkouts } from "@/lib/interface";
import dictionary from "@/dictionaries/en-US.json";
import { formatDate, formatTotalLifted } from "@/lib/util";
import { getUser } from "@/lib/auth";
import { cookies } from "next/headers";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import Loading from "./loading";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";

export default async function Dashboard() {
    const token: string = (await cookies()).get('token')?.value!;
    
    const fetchUser = await apiWithAuth(token).get('users/' + getUser(token)?.sub );
    const user: User = fetchUser.data;
    const fetchLastWorkouts = await apiWithAuth(token).get('workouts/user/' + getUser(token)?.sub + '/last');
    const lastWorkouts: LastWorkouts[] = fetchLastWorkouts.data;
    const fetchAllWorkouts = await apiWithAuth(token).get('workouts/user/' + getUser(token)?.sub + '/all');
    const allWorkouts: LastWorkouts[] = fetchAllWorkouts.data;

    return (
        <Suspense fallback={<Loading />} >
            <Header />
            <Scrollable>
                <Hero>
                    <h1 className="text-3xl text-white max-w-screen-md mx-auto">
                        Let&apos;s go, 
                        <span className="block">
                            <strong className="font-bold text-4xl">
                                { user.name.split(' ', 1) }!
                            </strong>
                        </span>
                    </h1>
                    <Box>
                        <BoxItem data={user.totalWorkouts} description="logged workouts" />
                        <BoxItem data={formatTotalLifted(user.totalLifted) + ' kg'} description="total lifted" />
                    </Box>
                </Hero>
                <Main>
                    <AnalyticsDashboard workouts={allWorkouts} />
                </Main>
            </Scrollable>
            <Footer />
        </Suspense>
    );
}