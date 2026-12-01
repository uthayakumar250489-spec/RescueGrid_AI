import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import type { Database } from '@/integrations/supabase/types';
import { entities, emptyWorkspace, saveSchema, validateDetails } from './model';
export const getDemoWorkspace=createServerFn({method:'GET'}).handler(async()=>{
 const key=process.env['SUPABASE_PUBLISHABLE_KEY'];const url=process.env['SUPABASE_URL'];
 if(!key||!url)throw new Error('Saved data connection is unavailable.');
 const client=createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(key.startsWith('sb_')&&h.get('Authorization')===`Bearer ${key}`)h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
 const result=emptyWorkspace();await Promise.all(entities.map(async entity=>{const {data,error}=await client.from(entity).select('*').is('owner_id',null).order('created_at');if(error)throw error;result[entity]=data;}));return result;
});
export const saveWorkspaceRecord=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input)=>saveSchema.parse(input)).handler(async({data,context})=>{
 validateDetails(data.entity,data.details,data.status);
 const values={name:data.name,status:data.status,details:data.details,is_demo:true,owner_id:context.userId,source_id:data.source_id??null};
 const query=data.id?context.supabase.from(data.entity).update(values).eq('id',data.id).eq('owner_id',context.userId):context.supabase.from(data.entity).insert(values);
 const {data:row,error}=await query.select().single();if(error)throw new Error(error.message);return row;
});
export const deleteWorkspaceRecord=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input)=>z.object({entity:z.enum(entities),id:z.string().uuid()}).parse(input)).handler(async({data,context})=>{
 const {data:row,error}=await context.supabase.from(data.entity).select('details').eq('id',data.id).eq('owner_id',context.userId).single();if(error)throw new Error('Only your own records can be removed.');
 if(data.entity==='uploaded_media'&&typeof row.details==='object'&&row.details&&!Array.isArray(row.details)&&typeof row.details['path']==='string'&&row.details['path'].startsWith(context.userId+'/')) {const {error:storageError}=await context.supabase.storage.from('disaster-media').remove([row.details['path']]);if(storageError)throw storageError;}
 const {error:deleteError}=await context.supabase.from(data.entity).delete().eq('id',data.id).eq('owner_id',context.userId);if(deleteError)throw deleteError;return {success:true};
});
