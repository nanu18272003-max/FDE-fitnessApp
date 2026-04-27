import Link from "next/link";
import HistoryIcon from "./icons/HistoryIcon";
import ProfileIcon from "./icons/ProfileIcon";
import WorkoutIcon from "./icons/WorkoutIcon";
import HomeIcon from "./icons/HomeIcon";
import BotIcon from "./icons/BotIcon";

export default function Footer() {
    return (
            <footer className="pb-8 pt-4 bg-white/5 backdrop-blur-2xl border-t border-white/10 relative z-50 rounded-t-3xl">
                <nav className="flex justify-around items-center text-white/70 text-[0.7rem] font-medium text-center max-w-screen-md mx-auto px-4">
                    <div className="flex-1">
                        <Link href="/dashboard" className="flex flex-col items-center gap-1.5 hover:text-white transition-all group">
                            <HomeIcon className="w-6 fill-white opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                            <span className="tracking-wide">Home</span>
                        </Link>
                    </div>
                    <div className="flex-1">
                        <Link href="/dashboard/history" className="flex flex-col items-center gap-1.5 hover:text-white transition-all group">
                            <HistoryIcon className="w-6 fill-white opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                            <span className="tracking-wide">History</span>
                        </Link>
                    </div>
                    
                    {/* Floating Center Button for Coach AI */}
                    <div className="flex-[1.2] flex justify-center -mt-12">
                        <Link href="/dashboard/coach" className="relative group">
                            <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
                            <div className="relative bg-gradient-to-b from-blue-400 to-blue-600 w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-2xl shadow-blue-500/40 border-2 border-white/30 group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                                <BotIcon className="w-8 fill-white drop-shadow-md" />
                            </div>
                        </Link>
                    </div>

                    <div className="flex-1">
                        <Link href="/dashboard/workout/new" className="flex flex-col items-center gap-1.5 hover:text-white transition-all group">
                            <WorkoutIcon className="w-6 fill-white opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                            <span className="tracking-wide">Workout</span>
                        </Link>
                    </div>
                    <div className="flex-1">
                        <Link href="/dashboard/settings" className="flex flex-col items-center gap-1.5 hover:text-white transition-all group">
                            <ProfileIcon className="w-6 fill-white opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                            <span className="tracking-wide">Profile</span>
                        </Link>
                    </div>
                </nav>
            </footer>
    )
}