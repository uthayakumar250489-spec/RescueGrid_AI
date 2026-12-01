import { createFileRoute } from '@tanstack/react-router';
import { MapPage } from '@/components/rescue/map-page';
import { demoOptions } from '@/lib/rescue/queries';
import { pageHead } from '@/lib/rescue/model';
export const Route=createFileRoute('/map')({head:()=>pageHead('Disaster Map','Explore sample flood zones, affected buildings, blocked roads and vehicles on the RescueGrid AI disaster map.'),loader:({context})=>context.queryClient.ensureQueryData(demoOptions),component:MapPage});
