import { createFileRoute } from '@tanstack/react-router';
import { ReportsPage } from '@/components/rescue/reports';
import { demoOptions } from '@/lib/rescue/queries';
import { pageHead } from '@/lib/rescue/model';
export const Route=createFileRoute('/reports')({head:()=>pageHead('Assessment Reports','Save, review and download flood assessment reports and simulated rescue response plans.'),loader:({context})=>context.queryClient.ensureQueryData(demoOptions),component:ReportsPage});
