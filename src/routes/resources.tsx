import { createFileRoute } from '@tanstack/react-router';
import { ResourcesPage } from '@/components/rescue/resources';
import { demoOptions } from '@/lib/rescue/queries';
import { pageHead } from '@/lib/rescue/model';
export const Route=createFileRoute('/resources')({head:()=>pageHead('Resource Management','Manage rescue teams, medical kits, boats and response vehicles with illustrative resource assignments.'),loader:({context})=>context.queryClient.ensureQueryData(demoOptions),component:ResourcesPage});
