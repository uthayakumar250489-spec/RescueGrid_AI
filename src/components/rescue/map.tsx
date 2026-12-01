import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { number, text, priorityScore, riskClass, type RecordRow } from '@/lib/rescue/model';
export default function DisasterMap({zones,detections=[],large=false}:{zones:RecordRow[];detections?:RecordRow[];large?:boolean}) {const element=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(!element.current)return;const map=L.map(element.current,{scrollWheelZoom:false}).setView([12.972,80.23],12);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',maxZoom:19}).addTo(map);
 const colors=getComputedStyle(element.current);const bounds:L.LatLngExpression[]=[];
 zones.forEach((zone,index)=>{const point:L.LatLngExpression=[number(zone,'lat'),number(zone,'lng')];bounds.push(point);const risk=riskClass(zone.status);const color=colors.getPropertyValue(`--${risk==='success'?'moderate':risk}`).trim();L.circle(point,{radius:650,color,fillColor:color,fillOpacity:.12,weight:1,dashArray:'4 5'}).addTo(map);
 const content=document.createElement('div');const title=document.createElement('strong');title.textContent=zone.name;content.append(title);for(const line of [`${zone.status} · Priority ${priorityScore(zone)}/100`,`${number(zone,'people')} possible people at risk`,'DEMO · Sample coordinates']){content.append(document.createElement('br'));content.append(document.createTextNode(line));}
 L.marker(point,{icon:L.divIcon({className:`map-pin ${risk}`,html:String(index+1),iconSize:[28,28],iconAnchor:[14,14]}),title:zone.name,keyboard:true}).addTo(map).bindPopup(content);
 });
 detections.forEach(row=>{const cls=text(row,'class');const content=document.createElement('div');content.textContent=`${row.name} · ${cls} · ${Math.round(number(row,'confidence')*100)}% simulated confidence · Sample location`;L.marker([number(row,'lat'),number(row,'lng')],{icon:L.divIcon({className:'map-pin object-pin',html:cls==='Vehicle'?'V':cls==='Road'?'R':cls==='Boat'?'B':'⌂',iconSize:[22,22]}),title:row.name}).addTo(map).bindPopup(content);});
 if(bounds.length)map.fitBounds(L.latLngBounds(bounds),{padding:[50,40],maxZoom:13});const resize=new ResizeObserver(()=>map.invalidateSize());resize.observe(element.current);return()=>{resize.disconnect();map.remove();};},[zones,detections]);
 return <div className={`map-container ${large?'large':''}`}><div ref={element} aria-label="Interactive disaster map with sample Chennai coordinates" /></div>;
}
