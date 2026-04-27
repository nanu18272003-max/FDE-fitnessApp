import Header from "@/components/Header";
import Scrollable from "@/components/Scrollable";
import Main from "@/components/Main";
import { Suspense } from "react";
import { apiWithAuth } from "@/lib/api";
import { LastWorkouts } from "@/lib/interface";
import { getUser } from "@/lib/auth";
import { cookies } from "next/headers";
import Footer from "@/components/Footer";
import Loading from "./loading";
import AIChatComponent from "@/components/AIChatComponent";

export default async function CoachPage() {
    const token: string = (await cookies()).get('token')?.value!;

    let workoutHistory: LastWorkouts[] = [];
    let userName = "Atleta"; 

    try {
        const fetchWorkoutHistory = await apiWithAuth(token).get('workouts/user/' + getUser(token).sub + '/all');
        workoutHistory = fetchWorkoutHistory.data;
        const user = getUser(token);
        if ((user as any).name) {
            userName = (user as any).name;
        }
    } catch (e) {
        console.error("Failed to fetch workouts for AI context", e);
    }

    return (
        <>
            <Header navigationTitle="" />
            <Scrollable>
                <Main>
                    <Suspense fallback={<Loading />}>
                        <div className="max-w-screen-md mx-auto h-[calc(100vh-140px)] flex flex-col">
                            <h2 className="my-4 text-3xl font-bold">Coach AI</h2>
                            <AIChatComponent history={workoutHistory} userName={userName} />
                        </div>
                    </Suspense>
                </Main>
            </Scrollable>
            <Footer />
        </>
    );
}
