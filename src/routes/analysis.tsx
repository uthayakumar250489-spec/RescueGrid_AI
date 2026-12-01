import { createFileRoute } from '@tanstack/react-router';
import { AnalysisPage } from '@/components/rescue/analysis';
import { demoOptions } from '@/lib/rescue/queries';
import { pageHead } from '@/lib/rescue/model';
export const Route=createFileRoute('/analysis')({head:()=>pageHead('Image & Video Analysis','Review uploaded flood images and videos with explicitly simulated object detections and private media storage.'),loader:({context})=>context.queryClient.ensureQueryData(demoOptions),component:AnalysisPage});
