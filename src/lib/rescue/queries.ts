import { queryOptions } from '@tanstack/react-query';
import { getDemoWorkspace } from './workspace.functions';
export const demoOptions=queryOptions({queryKey:['demo-workspace'],queryFn:()=>getDemoWorkspace(),staleTime:60000});
