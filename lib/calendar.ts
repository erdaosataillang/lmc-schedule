import {useEffect,useState} from "react";
import {apiFetch} from "./lmc";
export type CalendarEntry={id:string;kind:"schedule"|"room";title:string;date:string;start:string;end:string;pollId?:string;project?:string;locationName?:string};
export {overlaps} from "./calendar-math";
export function useCalendarEvents(from:string,to:string,enabled:boolean,revision=0){const [entries,setEntries]=useState<CalendarEntry[]>([]),[error,setError]=useState(""),[loading,setLoading]=useState(false);useEffect(()=>{let stopped=false;setEntries([]);setError("");if(!enabled)return;setLoading(true);(async()=>{try{const r=await apiFetch(`/calendar/${from}/${to}`);const b=await r.json();if(!r.ok)throw new Error(b.error);if(!stopped)setEntries(b.entries);}catch(e){if(!stopped)setError((e as Error).message);}finally{if(!stopped)setLoading(false);}})();return()=>{stopped=true;};},[from,to,enabled,revision]);return {entries,error,loading};}
