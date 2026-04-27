'use client';

import { useState, useEffect } from "react";
import MenuLink from "./MenuLink";
import { UserToken } from "@/lib/interface";
import { getUser } from "@/lib/auth";

export default function StartWorkout() {
    const token = typeof document !== 'undefined' ? document.cookie.split("; ").find((row) => row.startsWith("token="))?.split("=")[1] || 'mock-token' : 'mock-token';
    const user = getUser(token);

    const[draftLink, setDraftLink] = useState(false);

    useEffect(() => {
        if(typeof localStorage !== 'undefined') {
            const workoutStorage = localStorage.getItem('workoutDraft');
            if(workoutStorage){
                const draft = JSON.parse(workoutStorage);
                if(draft.exercises.length > 0 && draft.user == user.sub) {
                    setDraftLink(true);
                }
            }    
        }
    }, [user.sub])

    if(draftLink) { return <MenuLink link="/dashboard/workout/new/track" title="Continue Workout" subtitle="Continue from where you left off" /> }

    return <MenuLink link="/dashboard/workout/new/track" title="Start Empty Workout" subtitle="Add exercises as you train" />
}