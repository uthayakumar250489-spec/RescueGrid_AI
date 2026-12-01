CREATE TABLE public.disaster_events (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), owner_id uuid, source_id uuid, name text NOT NULL, status text NOT NULL DEFAULT 'Active', is_demo boolean NOT NULL DEFAULT true, details jsonb NOT NULL DEFAULT '{}', created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.disaster_events TO anon; GRANT SELECT, INSERT, UPDATE, DELETE ON public.disaster_events TO authenticated; GRANT ALL ON public.disaster_events TO service_role;
ALTER TABLE public.disaster_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read samples and own events" ON public.disaster_events FOR SELECT USING (owner_id IS NULL OR owner_id=auth.uid());
CREATE POLICY "create own events" ON public.disaster_events FOR INSERT TO authenticated WITH CHECK(owner_id=auth.uid());
CREATE POLICY "edit own events" ON public.disaster_events FOR UPDATE TO authenticated USING(owner_id=auth.uid()) WITH CHECK(owner_id=auth.uid());
CREATE POLICY "delete own events" ON public.disaster_events FOR DELETE TO authenticated USING(owner_id=auth.uid());
CREATE TABLE public.uploaded_media (LIKE public.disaster_events INCLUDING ALL);
GRANT SELECT ON public.uploaded_media TO anon; GRANT SELECT, INSERT, UPDATE, DELETE ON public.uploaded_media TO authenticated; GRANT ALL ON public.uploaded_media TO service_role;
ALTER TABLE public.uploaded_media ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read samples and own media" ON public.uploaded_media FOR SELECT USING(owner_id IS NULL OR owner_id=auth.uid());
CREATE POLICY "create own media" ON public.uploaded_media FOR INSERT TO authenticated WITH CHECK(owner_id=auth.uid());
CREATE POLICY "edit own media" ON public.uploaded_media FOR UPDATE TO authenticated USING(owner_id=auth.uid()) WITH CHECK(owner_id=auth.uid());
CREATE POLICY "delete own media" ON public.uploaded_media FOR DELETE TO authenticated USING(owner_id=auth.uid());
CREATE TABLE public.object_detections (LIKE public.disaster_events INCLUDING ALL);
GRANT SELECT ON public.object_detections TO anon; GRANT SELECT, INSERT, UPDATE, DELETE ON public.object_detections TO authenticated; GRANT ALL ON public.object_detections TO service_role;
ALTER TABLE public.object_detections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read samples and own detections" ON public.object_detections FOR SELECT USING(owner_id IS NULL OR owner_id=auth.uid());
CREATE POLICY "create own detections" ON public.object_detections FOR INSERT TO authenticated WITH CHECK(owner_id=auth.uid());
CREATE POLICY "edit own detections" ON public.object_detections FOR UPDATE TO authenticated USING(owner_id=auth.uid()) WITH CHECK(owner_id=auth.uid());
CREATE POLICY "delete own detections" ON public.object_detections FOR DELETE TO authenticated USING(owner_id=auth.uid());
CREATE TABLE public.affected_zones (LIKE public.disaster_events INCLUDING ALL);
GRANT SELECT ON public.affected_zones TO anon; GRANT SELECT, INSERT, UPDATE, DELETE ON public.affected_zones TO authenticated; GRANT ALL ON public.affected_zones TO service_role;
ALTER TABLE public.affected_zones ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read samples and own zones" ON public.affected_zones FOR SELECT USING(owner_id IS NULL OR owner_id=auth.uid());
CREATE POLICY "create own zones" ON public.affected_zones FOR INSERT TO authenticated WITH CHECK(owner_id=auth.uid());
CREATE POLICY "edit own zones" ON public.affected_zones FOR UPDATE TO authenticated USING(owner_id=auth.uid()) WITH CHECK(owner_id=auth.uid());
CREATE POLICY "delete own zones" ON public.affected_zones FOR DELETE TO authenticated USING(owner_id=auth.uid());
CREATE TABLE public.response_resources (LIKE public.disaster_events INCLUDING ALL);
GRANT SELECT ON public.response_resources TO anon; GRANT SELECT, INSERT, UPDATE, DELETE ON public.response_resources TO authenticated; GRANT ALL ON public.response_resources TO service_role;
ALTER TABLE public.response_resources ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read samples and own resources" ON public.response_resources FOR SELECT USING(owner_id IS NULL OR owner_id=auth.uid());
CREATE POLICY "create own resources" ON public.response_resources FOR INSERT TO authenticated WITH CHECK(owner_id=auth.uid());
CREATE POLICY "edit own resources" ON public.response_resources FOR UPDATE TO authenticated USING(owner_id=auth.uid()) WITH CHECK(owner_id=auth.uid());
CREATE POLICY "delete own resources" ON public.response_resources FOR DELETE TO authenticated USING(owner_id=auth.uid());
CREATE TABLE public.assessment_reports (LIKE public.disaster_events INCLUDING ALL);
GRANT SELECT ON public.assessment_reports TO anon; GRANT SELECT, INSERT, UPDATE, DELETE ON public.assessment_reports TO authenticated; GRANT ALL ON public.assessment_reports TO service_role;
ALTER TABLE public.assessment_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read samples and own reports" ON public.assessment_reports FOR SELECT USING(owner_id IS NULL OR owner_id=auth.uid());
CREATE POLICY "create own reports" ON public.assessment_reports FOR INSERT TO authenticated WITH CHECK(owner_id=auth.uid());
CREATE POLICY "edit own reports" ON public.assessment_reports FOR UPDATE TO authenticated USING(owner_id=auth.uid()) WITH CHECK(owner_id=auth.uid());
CREATE POLICY "delete own reports" ON public.assessment_reports FOR DELETE TO authenticated USING(owner_id=auth.uid());
CREATE POLICY "private media read" ON storage.objects FOR SELECT TO authenticated USING(bucket_id='disaster-media' AND (storage.foldername(name))[1]=auth.uid()::text);
CREATE POLICY "private media upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK(bucket_id='disaster-media' AND (storage.foldername(name))[1]=auth.uid()::text);
CREATE POLICY "private media delete" ON storage.objects FOR DELETE TO authenticated USING(bucket_id='disaster-media' AND (storage.foldername(name))[1]=auth.uid()::text);
INSERT INTO public.disaster_events (name,status,details) VALUES ('Chennai Flood Response','Active','{"location":"Chennai, Tamil Nadu","severity":"Critical","date":"2026-12-01","description":"Simulated northeast monsoon flood response exercise."}');
INSERT INTO public.affected_zones (id,name,status,details) VALUES
('10000000-0000-4000-8000-000000000001','Velachery — Sector A','Critical','{"lat":12.979,"lng":80.218,"people":420,"damage":92,"access":15,"medical":8,"resources":20,"buildings":64,"roads":4}'),
('10000000-0000-4000-8000-000000000002','Pallikaranai — Sector B','Critical','{"lat":12.949,"lng":80.208,"people":310,"damage":85,"access":25,"medical":6,"resources":30,"buildings":58,"roads":3}'),
('10000000-0000-4000-8000-000000000003','Adyar — Sector C','High','{"lat":13.003,"lng":80.255,"people":245,"damage":68,"access":40,"medical":3,"resources":45,"buildings":42,"roads":2}'),
('10000000-0000-4000-8000-000000000004','Perungudi — Sector D','High','{"lat":12.962,"lng":80.246,"people":168,"damage":62,"access":50,"medical":4,"resources":55,"buildings":38,"roads":2}'),
('10000000-0000-4000-8000-000000000005','Guindy — Sector E','Moderate','{"lat":13.008,"lng":80.212,"people":86,"damage":38,"access":75,"medical":1,"resources":80,"buildings":27,"roads":1}'),
('10000000-0000-4000-8000-000000000006','Thoraipakkam — Sector F','Moderate','{"lat":12.927,"lng":80.235,"people":55,"damage":30,"access":80,"medical":2,"resources":85,"buildings":19,"roads":0}');
INSERT INTO public.response_resources(name,status,details) VALUES
('NDRF Alpha','Available','{"type":"Rescue team","quantity":12,"location":"Guindy base","assignment":"Unassigned"}'),
('NDRF Bravo','Deployed','{"type":"Rescue team","quantity":8,"location":"Adyar","assignment":"Adyar — Sector C"}'),
('Rescue boats','Available','{"type":"Boat","quantity":6,"location":"Guindy base","assignment":"Unassigned"}'),
('Medical kits','Available','{"type":"Medical kit","quantity":48,"location":"Medical staging","assignment":"Unassigned"}'),
('Emergency ambulances','Available','{"type":"Vehicle","quantity":4,"location":"Guindy base","assignment":"Unassigned"}'),
('High-clearance trucks','Available','{"type":"Vehicle","quantity":3,"location":"Perungudi","assignment":"Unassigned"}');
INSERT INTO public.uploaded_media(name,status,details) VALUES('Chennai aerial assessment','Sample','{"type":"image/jpeg","path":"sample","description":"Generated demonstration image, not live disaster footage."}');
INSERT INTO public.object_detections(name,status,details) VALUES
('Building 01','Simulated','{"class":"Building","confidence":0.96,"lat":12.9792,"lng":80.2183,"timestamp":0,"box":[9,39,24,31]}'),
('Building 02','Simulated','{"class":"Building","confidence":0.94,"lat":12.98,"lng":80.219,"timestamp":0,"box":[52,14,17,25]}'),
('Vehicle 01','Simulated','{"class":"Vehicle","confidence":0.89,"lat":12.978,"lng":80.219,"timestamp":0,"box":[51,38,5,10]}'),
('Vehicle 02','Simulated','{"class":"Vehicle","confidence":0.87,"lat":12.976,"lng":80.217,"timestamp":0,"box":[52,52,7,9]}'),
('Rescue boat 01','Simulated','{"class":"Boat","confidence":0.93,"lat":12.982,"lng":80.216,"timestamp":0,"box":[45,26,6,8]}'),
('Flooded road 01','Simulated','{"class":"Road","confidence":0.97,"lat":12.974,"lng":80.22,"timestamp":0,"box":[35,32,26,55]}');
INSERT INTO public.assessment_reports(name,status,details) VALUES('Chennai flood — initial assessment','Reviewed','{"summary":"DEMO: Six illustrative flood zones. Velachery and Pallikaranai require first-priority boat access. All figures are simulated; field verification is required before any deployment.","zone":"All zones","author":"Demo command team"}');