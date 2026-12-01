import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/rescue/dashboard';
import { demoOptions } from '@/lib/rescue/queries';
import { pageHead } from '@/lib/rescue/model';
export const Route=createFileRoute('/')({head:()=>pageHead('Command Center','RescueGrid AI flood response command center with sample affected zones, coordinated agents and rescue priorities.'),loader:({context})=>context.queryClient.ensureQueryData(demoOptions),component:Dashboard});
