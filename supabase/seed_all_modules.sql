-- ==============================================================================
-- ELAN EVENTS — FULL CMS MODULES SEED DATA SCRIPT (IDEMPOTENT & ERROR-FREE)
-- ==============================================================================

-- 1. SEED 4 SERVICES
INSERT INTO public.services (number, title, slug, short_description, description, capabilities, image, order_num, published)
VALUES
(
  '01',
  'WEDDING PLANNING',
  'wedding-planning',
  'A ceremony of restraint and beauty, designed around the people and moments that matter.',
  'We design and produce immersive weddings that honor architectural beauty, intimate personal narrative, and flawless hospitality. From remote destination estates to historic cathedral ceremonies, we coordinate every touchpoint with calm elegance.',
  '["Full planning", "Destination weddings", "Ceremony design", "Reception design", "Vendor coordination", "Guest experience", "Hospitality", "Logistics"]'::jsonb,
  'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
  1,
  true
),
(
  '02',
  'CORPORATE EVENTS',
  'corporate-events',
  'Sharp, precise and effective experiences designed to bring people together and leave a lasting impression.',
  'High-stakes corporate gatherings require uncompromising technical precision and spatial impact. We build keynote environments, international executive summits, and product launches that command authority and elevate brand prestige.',
  '["Conferences", "Executive summits", "Product launches", "Brand experiences", "Corporate hospitality", "AV / technical production", "Stage management", "Guest flow", "Venue sourcing"]'::jsonb,
  'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1400&auto=format&fit=crop',
  2,
  true
),
(
  '03',
  'PRIVATE CELEBRATIONS',
  'private-celebrations',
  'Intimate milestone dinners, anniversary galas, and bespoke private gatherings.',
  'From private island celebrations to milestone anniversaries in historic palazzos, our private affairs team curates completely bespoke, highly confidential experiences tailored to our clients.',
  '["Milestone birthdays", "Anniversary dinners", "Private estate galas", "Intimate gatherings", "Catering & sommelier curation", "Confidentiality management", "Entertainment booking"]'::jsonb,
  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1400&auto=format&fit=crop',
  3,
  true
),
(
  '04',
  'LIVE PRODUCTIONS & FESTIVALS',
  'live-productions',
  'Monumental audiovisual scenography, architectural mapping, and stadium-scale cultural performances.',
  'Large-scale public and private cultural productions require deep engineering mastery and world-class artist coordination. We deliver unforgettable sensory installations and symphonic live performances across the globe.',
  '["Architectural projection mapping", "Symphonic acoustics", "Stage design & kinetic hoists", "Laser & lighting direction", "Crowd & security logistics", "Broadcast engineering"]'::jsonb,
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1400&auto=format&fit=crop',
  4,
  true
)
ON CONFLICT (slug) DO UPDATE
SET title = EXCLUDED.title,
    short_description = EXCLUDED.short_description,
    description = EXCLUDED.description,
    capabilities = EXCLUDED.capabilities,
    image = EXCLUDED.image,
    order_num = EXCLUDED.order_num,
    published = EXCLUDED.published,
    updated_at = now();

-- 2. SEED 12 GALLERY FRAMES
INSERT INTO public.gallery_images (number, title, slug, image, category, event_slug, event_title, caption, alt, aspect_ratio, featured, order_num, published)
VALUES
('01', 'Grand Canal Marquee', 'grand-canal-marquee', 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2000&auto=format&fit=crop', 'WEDDINGS', 'symphony-at-chantilly', 'Symphony at Chantilly', 'Canal dinner beneath suspended crystal lighting structures engineered specifically to preserve the centuries-old facade.', 'Grand canal wedding marquee at Chateau de Chantilly', 'landscape', true, 1, true),
('02', 'Viennese Kinetic Installation', 'viennese-kinetic-installation', 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=2000&auto=format&fit=crop', 'GALAS', 'the-luminary-gala', 'The Luminary Gala', 'Kinetic lighting sculptures in cadence with a 90-piece live orchestra.', 'Luminary Gala orchestra in Vienna', 'landscape', true, 2, true),
('03', 'Zurich Diplomatic Forum', 'zurich-diplomatic-forum', 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2000&auto=format&fit=crop', 'CORPORATE', 'zurich-summit', 'The Zurich Summit', 'Acoustic privacy and spatial containment on the banks of Lake Zurich.', 'Zurich Summit pavilion', 'landscape', true, 3, true),
('04', 'Tokyo Rooftop Pavilion', 'tokyo-rooftop-pavilion', 'https://images.unsplash.com/photo-1508997449629-303059a039c0?q=80&w=2000&auto=format&fit=crop', 'BRAND', 'tokyo-brand-production', 'Tokyo Pavilion Horizon', 'Traditional Japanese timber framing with holographic projection surfaces.', 'Tokyo luxury brand pavilion', 'landscape', true, 4, true),
('05', 'Villa Ephrussi Garden Dinner', 'villa-ephrussi-dinner', 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2000&auto=format&fit=crop', 'PRIVATE', 'paris-private-celebration', 'Villa Ephrussi Celebration', 'Floating dining platform erected over the musical fountains.', 'Villa Ephrussi private celebration', 'landscape', true, 5, true),
('06', 'Kyoto Bamboo Sanctuary', 'kyoto-bamboo-sanctuary', 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2000&auto=format&fit=crop', 'CULTURAL', 'kyoto-cultural-forum', 'Acoustic Sanctuary Forum', 'Zero-impact structural deployment in a historic Japanese sanctuary.', 'Kyoto temple cultural forum', 'landscape', true, 6, true),
('07', 'Berlin Industrial Scenography', 'berlin-industrial-scenography', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2000&auto=format&fit=crop', 'LIVE', 'arena-nocturne-production', 'Arena Nocturne Spectacle', 'Ninety-piece orchestra with high-speed automated kinetic hoists.', 'Berlin industrial live concert', 'landscape', true, 7, true),
('08', 'Lake Como Solstice Reception', 'lake-como-solstice-reception', 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2000&auto=format&fit=crop', 'WEDDINGS', 'solstice-estate-wedding', 'Solstice Estate Reception', 'Private boat flotillas and glass-enclosed lakeside dining marquee.', 'Lake Como solstice wedding reception', 'landscape', true, 8, true),
('09', 'Monaco Harbour Nocturne', 'monaco-harbour-nocturne', 'https://images.unsplash.com/photo-1544077960-604201fe74bc?q=80&w=2000&auto=format&fit=crop', 'GALAS', 'the-luminary-gala', 'The Luminary Gala', 'Yacht hospitality and harbor illumination during grand prix gala.', 'Monaco harbor yacht gala', 'landscape', false, 9, true),
('10', 'Amalfi Cliffside Pavilion', 'amalfi-cliffside-pavilion', 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2000&auto=format&fit=crop', 'PRIVATE', 'paris-private-celebration', 'Villa Ephrussi Celebration', 'Private terrace milestone dinner overlooking the Mediterranean.', 'Amalfi cliffside celebration', 'landscape', false, 10, true),
('11', 'Geneva Intergovernmental Hall', 'geneva-intergovernmental-hall', 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2000&auto=format&fit=crop', 'CORPORATE', 'zurich-summit', 'The Zurich Summit', 'Broadcast-grade spatial architecture and high-security conference halls.', 'Geneva summit conference hall', 'landscape', false, 11, true),
('12', 'Saint-Tropez Coastal Gala', 'saint-tropez-coastal-gala', 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2000&auto=format&fit=crop', 'GALAS', 'the-luminary-gala', 'The Luminary Gala', 'Seaside banquet production beneath architectural lighting arrays.', 'Saint-Tropez coastal gala', 'landscape', false, 12, true)
ON CONFLICT (slug) DO UPDATE
SET title = EXCLUDED.title,
    image = EXCLUDED.image,
    category = EXCLUDED.category,
    event_slug = EXCLUDED.event_slug,
    event_title = EXCLUDED.event_title,
    caption = EXCLUDED.caption,
    alt = EXCLUDED.alt,
    aspect_ratio = EXCLUDED.aspect_ratio,
    featured = EXCLUDED.featured,
    order_num = EXCLUDED.order_num,
    published = EXCLUDED.published,
    updated_at = now();

-- 3. SEED 8 REVIEWS (Idempotent: clears prior test rows before re-populating)
DELETE FROM public.reviews WHERE number IN ('01', '02', '03', '04', '05', '06', '07', '08');

INSERT INTO public.reviews (number, quote, short_quote, client_name, client_role, event_type, category, location, country, year, event_slug, event_title, image, featured, order_num, published)
VALUES
('01', 'ELAN transformed what could have been a standard state-level forum into a breathtaking architectural statement. The acoustic containment was absolute, yet the room felt open to the Alps.', 'A breathtaking architectural statement.', 'Ambassador H. von Berg', 'Swiss Federal Chancellery', 'Intergovernmental Forum', 'CORPORATE', 'Zurich', 'Switzerland', '2026', 'zurich-summit', 'The Zurich Summit', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop', true, 1, true),
('02', 'The kinetic chandelier installation moving with our symphonic orchestra was nothing short of miraculous. ELAN understood our historical venue with total reverence.', 'Nothing short of miraculous.', 'Baroness C. Lindemann', 'Vienna Philharmonic Patron', 'Philanthropic Opera Gala', 'GALAS', 'Vienna', 'Austria', '2026', 'the-luminary-gala', 'The Luminary Gala', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop', true, 2, true),
('03', 'Our three-day celebration at Chantilly was handled with supreme discretion and artistic perfection. Our guests are still speaking of the grand canal dinner.', 'Handled with supreme discretion and artistic perfection.', 'Lord & Lady Ashford', 'Private Patrons', 'Historic Estate Nuptials', 'WEDDING', 'Chantilly', 'France', '2025', 'symphony-at-chantilly', 'Symphony at Chantilly', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop', true, 3, true),
('04', 'Constructing a timber pavilion on a Roppongi rooftop in 14 days without disrupting the neighborhood was an engineering triumph. The spatial projection was stunning.', 'An engineering triumph.', 'Kenjiro Takahashi', 'Senior VP, Global Luxury Maison', 'Architectural Activation', 'BRAND', 'Tokyo', 'Japan', '2025', 'tokyo-brand-production', 'Tokyo Pavilion Horizon', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop', true, 4, true),
('05', 'The floating dinner platform on the Ephrussi fountain garden was an unforgettable vision. ELAN executed our intimate milestone with consummate mastery.', 'Consummate mastery and calm authority.', 'Eleonore & David Vance', 'Private Milestone Hosts', 'Riviera Milestone Dinner', 'PRIVATE', 'Saint-Jean-Cap-Ferrat', 'France', '2025', 'paris-private-celebration', 'Villa Ephrussi Celebration', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop', false, 5, true),
('06', 'Zero-impact structural guidelines at our sacred temple sanctuary were honored flawlessly. ELAN is the only team we trust with our heritage properties.', 'The only team we trust with our heritage.', 'Master S. Minamoto', 'Cultural Preservation Council', 'Philosophical Retreat', 'CULTURAL', 'Kyoto', 'Japan', '2024', 'kyoto-cultural-forum', 'Acoustic Sanctuary Forum', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop', false, 6, true),
('07', 'Producing 8,000 attendees inside a decommissioned turbine hall with a 90-piece orchestra without a single hitch is unprecedented. ELAN is unrivaled.', 'ELAN is unrivaled in live scenography.', 'Marcus Brandt', 'Festival Creative Director', 'Audiovisual Spectacle', 'LIVE', 'Berlin', 'Germany', '2025', 'arena-nocturne-production', 'Arena Nocturne Spectacle', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop', false, 7, true),
('08', 'Lake Como has seen many celebrations, but our Solstice reception created memories our family will treasure for generations. The midnight fireworks choreography was sublime.', 'Memories our family will treasure for generations.', 'Countess M. Rossi', 'Estate Owner', 'Lakeside Nuptials', 'WEDDING', 'Lake Como', 'Italy', '2024', 'solstice-estate-wedding', 'Solstice Estate Reception', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop', false, 8, true);

-- 4. SEED 5 FAQS (Idempotent: clears prior test rows before re-populating)
DELETE FROM public.faqs WHERE number IN ('01', '02', '03', '04', '05');

INSERT INTO public.faqs (number, question, answer, category, order_num, published)
VALUES
('01', 'How far ahead should we book?', 'For weddings and large productions, 6 to 12 months is recommended. For private parties, 3 months is often sufficient. We also accommodate rapid-response projects subject to calendar availability.', 'BOOKING', 1, true),
('02', 'What budgets do you work with?', 'We work with budgets that respect the scale and ambition of the event. We provide transparent, itemized proposals with zero hidden markups or compromised standards.', 'BUDGET', 2, true),
('03', 'Can you manage destination events?', 'Yes. We have produced high-profile events across twenty-five cities globally, managing international travel, municipal permits, and elite local vendor networks.', 'DESTINATION', 3, true),
('04', 'Do you provide decoration and entertainment?', 'Both are core to our practice. We concept and build the spatial architecture, lighting, florals, and directly manage world-class artist booking and stage direction.', 'PRODUCTION', 4, true),
('05', 'What if we only have a vague idea?', 'That is where our creative direction begins. We ask the right questions to extract your vision, shaping a complete sensory concept from your initial feeling.', 'CREATIVE', 5, true);

-- 5. SEED SITE SETTINGS
INSERT INTO public.site_settings (id, brand_name, contact_email, contact_phone, studio_address, social_links, seo_defaults)
VALUES (
  'default',
  'ELAN EVENTS',
  'inquiries@elanevents.com',
  '+44 (0) 20 7946 0912',
  '15 Berkeley Square, Mayfair, London W1J 6EB',
  '{"instagram": "https://instagram.com", "facebook": "https://facebook.com", "linkedin": "https://linkedin.com", "youtube": "https://youtube.com"}'::jsonb,
  '{"title": "ELAN EVENTS | Bespoke Luxury Events & Architectural Productions", "description": "Creating extraordinary celebrations, experiences and productions worth remembering."}'::jsonb
)
ON CONFLICT (id) DO UPDATE
SET brand_name = EXCLUDED.brand_name,
    contact_email = EXCLUDED.contact_email,
    contact_phone = EXCLUDED.contact_phone,
    studio_address = EXCLUDED.studio_address,
    social_links = EXCLUDED.social_links,
    seo_defaults = EXCLUDED.seo_defaults,
    updated_at = now();

-- 6. SEED NAVIGATION ITEMS (Idempotent: clears prior default nav items before re-inserting)
DELETE FROM public.navigation_items WHERE label IN ('HOME', 'ABOUT', 'SERVICES', 'EVENTS', 'GALLERY', 'REVIEWS', 'CONTACT');

INSERT INTO public.navigation_items (label, href, order_num, is_external, enabled)
VALUES
('HOME', '/', 1, false, true),
('ABOUT', '/about', 2, false, true),
('SERVICES', '/services', 3, false, true),
('EVENTS', '/events', 4, false, true),
('GALLERY', '/gallery', 5, false, true),
('REVIEWS', '/reviews', 6, false, true),
('CONTACT', '/contact', 7, false, true);
