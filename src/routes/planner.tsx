import { createFileRoute } from '@tanstack/react-router';
import { PlannerPage } from '@/components/rescue/planner';
import { demoOptions } from '@/lib/rescue/queries';
import { pageHead } from '@/lib/rescue/model';
export const Route=createFileRoute('/planner')({head:()=>pageHead('Rescue Priority Planner','Combine four simulated agents with transparent risk scoring to draft a flood rescue response plan.'),loader:({context})=>context.queryClient.ensureQueryData(demoOptions),component:PlannerPage});
