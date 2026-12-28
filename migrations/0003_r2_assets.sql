UPDATE events
SET image = REPLACE(image, '/images/events/', '/api/assets/events/')
WHERE image LIKE '/images/events/%';

UPDATE team_members
SET image = REPLACE(image, '/images/team/', '/api/assets/team/')
WHERE image LIKE '/images/team/%';

UPDATE media_items
SET src = REPLACE(src, '/images/media/', '/api/assets/media/')
WHERE src LIKE '/images/media/%';
