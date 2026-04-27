import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Scrollable from "@/components/Scrollable";
import Main from "@/components/Main";
import MenuCard from "@/components/MenuCard";
import MenuLink from "@/components/MenuLink";
import StartWorkout from "@/components/StartWorkout";

export default function NewWorkout() {

    return (
        <>
            <Header />
            <Scrollable>
                <Main>
                    <h2 className="my-4 text-3xl font-bold max-w-screen-md mx-auto">New Workout</h2>
                    <MenuCard>
                        <StartWorkout />
                        <MenuLink link="/dashboard/workout/new/from-history" title="Use Previous Workout" subtitle="Start from a logged workout" />
                    </MenuCard>
                </Main>
            </Scrollable>
            <Footer />
        </>
    );
}