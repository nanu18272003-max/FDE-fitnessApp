import Link from "next/link";

export default function Card(props: {link?: string, title?: string, subtitle?:string, exercises?: number, time?: number, weight?: number, loading?: boolean} ){

    const titleTag = <h3 className="text-xl font-bold text-white mb-1">{props.title}</h3>
    const subtitleTag = <p className="text-[.75rem] text-white/50">{props.subtitle}</p>
    const exercisesTag = <div className="basis-1/3 text-[.625rem] uppercase text-white/40 tracking-wider font-semibold">
        <span className="block text-xl font-black text-white">{props.exercises}</span> 
        Exercises
    </div>
    const timeTag = <div className="basis-1/3 text-[.625rem] uppercase text-white/40 tracking-wider font-semibold">
        <span className="block text-xl font-black text-white">{props.time}m</span> 
        Duration
    </div>
    const weightTag = <div className="basis-1/3 text-[.625rem] uppercase text-white/40 tracking-wider font-semibold">
        <span className="block text-xl font-black text-blue-400 normal-case">{props.weight}kg</span> 
        Volume
    </div>

    if(props.loading){
        return (
            <div className="mt-2 mb-4 p-5 bg-white/5 border border-white/10 rounded-2xl max-w-screen-md mx-auto backdrop-blur-sm">
                <div className="h-6 w-5/6 mt-1 block bg-white/10 rounded-full animate-pulse"></div>
                <div className="h-4 w-2/4 mt-2 block bg-white/10 rounded-full animate-pulse"></div>
    
                <div className="flex gap-4 mt-6 pt-4 text-center border-t border-white/5">
                    <div className="basis-1/3 h-14 bg-white/10 rounded-xl animate-pulse"></div>
                    <div className="basis-1/3 h-14 bg-white/10 rounded-xl animate-pulse"></div>
                    <div className="basis-1/3 h-14 bg-white/10 rounded-xl animate-pulse"></div>
                </div>
            </div>
        )
    }

    return (
        <Link href={props.link ? props.link : '#'}>
            <div className="mt-2 mb-4 p-5 bg-white/5 border border-white/10 rounded-2xl max-w-screen-md mx-auto backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all group overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl -mr-10 -mt-10 group-hover:bg-blue-500/10 transition-colors"></div>
                
                { props.title ? titleTag : '' }
                { props.subtitle ? subtitleTag : '' }

                { props.time || props.weight || props.exercises ?
                <div className="flex gap-4 mt-6 pt-4 text-center border-t border-white/10">
                    { exercisesTag }
                    { timeTag }
                    { weightTag }
                </div>
                : '' }
            </div>
        </Link>
    )

}