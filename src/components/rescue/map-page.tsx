import { useState } from 'react';
import { Download, Layers, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Shell, PageHeading } from './shell';
import { useWorkspace } from './workspace';
import { MapPanel } from './map-panel';
import { RecordTable } from './records';
import { exportDetections } from '@/lib/rescue/model';
export function MapPage(){const {data}=useWorkspace();const [risk,setRisk]=useState('All risk levels');const [search,setSearch]=useState('');const [objects,setObjects]=useState(true);const zones=data.affected_zones.filter(z=>(risk==='All risk levels'||z.status===risk)&&z.name.toLowerCase().includes(search.toLowerCase()));return <Shell><PageHeading title="Disaster Map" subtitle="Sample flood zones, affected objects and road access across Chennai." eyebrow="GEOSPATIAL INTELLIGENCE"><Button variant="outline" onClick={()=>exportDetections(data.object_detections,'geojson')}><Download/>Export GeoJSON</Button></PageHeading><div className="filters"><div className="search-field"><Search/><Input aria-label="Search map zones" placeholder="Search affected zones…" value={search} onChange={e=>setSearch(e.target.value)}/></div><select className="field-select" aria-label="Filter map risk" value={risk} onChange={e=>setRisk(e.target.value)}>{['All risk levels','Critical','High','Moderate'].map(r=><option key={r}>{r}</option>)}</select><label className="flex items-center gap-2 text-xs ml-auto"><Checkbox checked={objects} onCheckedChange={v=>setObjects(v===true)}/><Layers size={14}/>Object markers</label><span className="panel-meta">{zones.length} VISIBLE ZONES</span></div><MapPanel zones={zones} detections={objects?data.object_detections:[]} large/><div className="warning-note">All map coordinates and colored risk boundaries are illustrative. No live satellite data or emergency feeds are connected.</div><div className="section-heading"><h2>Affected zone records</h2><p>FIELD VERIFICATION REQUIRED</p></div><RecordTable entity="affected_zones" rows={data.affected_zones}/></Shell>;}
