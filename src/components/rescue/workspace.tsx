import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQuery, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useRouter } from '@tanstack/react-router';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { entities, emptyWorkspace, mergeRecords, type WorkspaceData, type SaveInput, type Entity } from '@/lib/rescue/model';
import { demoOptions } from '@/lib/rescue/queries';
import { saveWorkspaceRecord, deleteWorkspaceRecord } from '@/lib/rescue/workspace.functions';
const AuthContext=createContext<{user:User|null;ready:boolean}>({user:null,ready:false});
export function WorkspaceProvider({children}:{children:ReactNode}) {const [user,setUser]=useState<User|null>(null);const [ready,setReady]=useState(false);const queryClient=useQueryClient();const router=useRouter();
 useEffect(()=>{let active=true;void supabase.auth.getUser().then(({data})=>{if(active){setUser(data.user);setReady(true);}});const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_IN'||event==='SIGNED_OUT'||event==='USER_UPDATED'){setUser(session?.user??null);setReady(true);void router.invalidate();if(event!=='SIGNED_OUT')void queryClient.invalidateQueries({queryKey:['own-workspace']});else queryClient.removeQueries({queryKey:['own-workspace']});}});return()=>{active=false;subscription.unsubscribe();};},[queryClient,router]);
 return <AuthContext.Provider value={{user,ready}}>{children}</AuthContext.Provider>; }
export const useIdentity=()=>useContext(AuthContext);
export function useWorkspace() {const {user}=useIdentity();const {data:samples}=useSuspenseQuery(demoOptions);const queryClient=useQueryClient();const saveFn=useServerFn(saveWorkspaceRecord);const deleteFn=useServerFn(deleteWorkspaceRecord);
 const own=useQuery({queryKey:['own-workspace',user?.id],enabled:!!user,queryFn:async()=>{if(!user)return emptyWorkspace();const result=emptyWorkspace();await Promise.all(entities.map(async entity=>{const {data,error}=await supabase.from(entity).select('*').eq('owner_id',user.id).order('created_at');if(error)throw error;result[entity]=data;}));return result;}});
 const data=emptyWorkspace();for(const entity of entities)data[entity]=mergeRecords(samples[entity],own.data?.[entity]??[]);
 async function save(input:SaveInput) {if(!user)throw new Error('Sign in to save records.');const row=await saveFn({data:input});await queryClient.invalidateQueries({queryKey:['own-workspace',user.id]});return row;}
 async function remove(entity:Entity,id:string){if(!user)throw new Error('Sign in to delete records.');await deleteFn({data:{entity,id}});await queryClient.invalidateQueries({queryKey:['own-workspace',user.id]});}
 return {data,samples,user,save,remove,isLoading:own.isFetching,error:own.error,refresh:()=>queryClient.invalidateQueries({queryKey:['own-workspace']})};
}
