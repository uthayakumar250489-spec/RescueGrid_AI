import { describe, expect, it } from 'vitest';
import { priorityScore, recommendation, validateDetails, geoJsonFor, mergeRecords, type RecordRow } from '@/lib/rescue/model';
function row(details:Record<string,number|string>,name='Zone'):RecordRow {return {id:'10000000-0000-4000-8000-000000000001',name,details,status:'Critical',owner_id:null,source_id:null,is_demo:true,created_at:'2026-12-01T00:00:00Z'};}
describe('Illustrative rescue priority uses all five requested factors',()=>{
 it('includes possible people at risk',()=>expect(priorityScore(row({people:500,damage:0,access:100,medical:0,resources:100}))).toBe(35));
 it('includes damage severity',()=>expect(priorityScore(row({people:0,damage:100,access:100,medical:0,resources:100}))).toBe(30));
 it('includes road accessibility',()=>expect(priorityScore(row({people:0,damage:0,access:0,medical:0,resources:100}))).toBe(15));
 it('includes nearby medical facilities',()=>expect(priorityScore(row({people:0,damage:0,access:100,medical:10,resources:100}))).toBe(10));
 it('includes available rescue resources',()=>expect(priorityScore(row({people:0,damage:0,access:100,medical:0,resources:0}))).toBe(10));
 it('caps normalized factors at a total of 100',()=>expect(priorityScore(row({people:10000,damage:100,access:0,medical:100,resources:0}))).toBe(100));
});
describe('Resource recommendations respect illustrative access',()=>{const flooded=row({people:500,damage:100,access:15,medical:8,resources:20},'Flooded');const accessible=row({people:100,damage:50,access:50,medical:3,resources:50},'Accessible');
 it('assigns boats to the highest priority zone',()=>expect(recommendation(row({type:'Boat'}),[accessible,flooded])?.name).toBe('Flooded'));
 it('assigns vehicles only to zones with at least 40% road access',()=>expect(recommendation(row({type:'Vehicle'}),[flooded,accessible])?.name).toBe('Accessible'));
});
describe('Saved records and exports',()=>{
 it('rejects invalid detection confidence',()=>expect(()=>validateDetails('object_detections',{class:'Building',confidence:1.1,lat:12,lng:80,timestamp:0},'Simulated')).toThrow());
 it('marks GeoJSON detections as simulated with sample coordinates',()=>{const result=geoJsonFor([row({lat:12.979,lng:80.218,class:'Building',confidence:.96})]);expect(result.features[0]?.properties.simulated).toBe(true);expect(result.features[0]?.geometry.coordinates).toEqual([80.218,12.979]);});
 it('private copies replace their immutable sample in the current workspace',()=>{const sample=row({});const copy={...sample,id:'copy',owner_id:'owner',source_id:sample.id};expect(mergeRecords([sample],[copy])).toEqual([copy]);});
});
