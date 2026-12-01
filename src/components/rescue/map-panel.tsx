import { lazy, Suspense } from 'react';
import { ClientOnly } from '@tanstack/react-router';
import { MapPinned } from 'lucide-react';
import type { RecordRow } from '@/lib/rescue/model';
const Map=lazy(()=>import('./map'));
export function MapPanel({zones,detections=[],large=false}:{zones:RecordRow[];detections?:RecordRow[];large?:boolean}) {return <section className="panel"><div className="panel-heading"><h2 className="panel-title"><MapPinned/>Disaster overview map</h2><span className="demo-badge">SAMPLE COORDINATES</span></div><ClientOnly fallback={<div className="map-container"/>}><Suspense fallback={<div className="map-container"/>}><Map zones={zones} detections={detections} large={large}/></Suspense></ClientOnly><div className="map-legend"><span><i className="legend-dot"/>Critical risk</span><span><i className="legend-dot high"/>High risk</span><span><i className="legend-dot moderate"/>Moderate risk</span><span><i className="legend-dot info"/>Detected objects</span><span className="ml-auto">Chennai, India</span></div></section>;}
