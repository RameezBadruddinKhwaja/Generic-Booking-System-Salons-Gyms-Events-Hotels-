-- =============================================
-- SAMPLE DATA FOR DEVELOPMENT
-- =============================================

-- Note: In production, these would be created through the application
-- This is for development/testing purposes only

-- Create sample admin user (requires manual auth.users creation in Supabase Dashboard)
-- INSERT INTO profiles (id, email, full_name, role) VALUES
-- ('admin-uuid-here', 'admin@bookit.com', 'Admin User', 'admin');

-- Sample providers will be created through the application

-- Sample categories for services
-- These are just examples - actual categories come from services table
COMMENT ON COLUMN services.category IS 'Categories: haircut, coloring, nails, massage, facial, personal-training, group-class, membership, conference-room, wedding-venue, party-space, standard-room, suite, villa';

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

-- Full-text search indexes
CREATE INDEX IF NOT EXISTS idx_providers_search
    ON providers USING gin(to_tsvector('english', business_name || ' ' || COALESCE(description, '')));

CREATE INDEX IF NOT EXISTS idx_services_search
    ON services USING gin(to_tsvector('english', name || ' ' || COALESCE(description, '')));

-- Composite indexes for common queries
CREATE INDEX IF NOT EXISTS idx_bookings_customer_date
    ON bookings(customer_id, booking_date DESC);

CREATE INDEX IF NOT EXISTS idx_bookings_provider_date
    ON bookings(provider_id, booking_date DESC);

CREATE INDEX IF NOT EXISTS idx_bookings_staff_date_time
    ON bookings(staff_id, booking_date, start_time)
    WHERE status NOT IN ('cancelled');

-- =============================================
-- HELPFUL VIEWS
-- =============================================

-- View for available time slots (considering existing bookings)
CREATE OR REPLACE VIEW available_slots AS
SELECT
    a.id,
    a.provider_id,
    a.staff_id,
    a.day_of_week,
    a.start_time,
    a.end_time,
    a.specific_date,
    p.business_name,
    p.timezone,
    s.name as staff_name
FROM availability_slots a
JOIN providers p ON a.provider_id = p.id
LEFT JOIN staff s ON a.staff_id = s.id
WHERE a.is_available = TRUE
AND p.is_active = TRUE
AND (s.is_active = TRUE OR s.id IS NULL);

-- View for booking statistics
CREATE OR REPLACE VIEW booking_stats AS
SELECT
    p.id as provider_id,
    p.business_name,
    COUNT(b.id) as total_bookings,
    COUNT(CASE WHEN b.status = 'completed' THEN 1 END) as completed_bookings,
    COUNT(CASE WHEN b.status = 'cancelled' THEN 1 END) as cancelled_bookings,
    SUM(CASE WHEN b.status = 'completed' AND b.payment_status = 'paid' THEN b.total_amount ELSE 0 END) as total_revenue,
    AVG(CASE WHEN b.status = 'completed' THEN b.total_amount END) as avg_booking_value
FROM providers p
LEFT JOIN bookings b ON p.id = b.provider_id
GROUP BY p.id, p.business_name;

-- =============================================
-- HELPER FUNCTIONS
-- =============================================

-- Function to get available time slots for a specific date
CREATE OR REPLACE FUNCTION get_available_slots(
    p_provider_id UUID,
    p_date DATE,
    p_duration INT
) RETURNS TABLE (
    slot_start TIME,
    slot_end TIME,
    staff_id UUID,
    staff_name TEXT
) AS $$
DECLARE
    v_day_of_week INT;
BEGIN
    v_day_of_week := EXTRACT(DOW FROM p_date);

    RETURN QUERY
    SELECT DISTINCT
        generate_series(a.start_time, a.end_time - (p_duration || ' minutes')::INTERVAL, (p_duration || ' minutes')::INTERVAL)::TIME as slot_start,
        (generate_series(a.start_time, a.end_time - (p_duration || ' minutes')::INTERVAL, (p_duration || ' minutes')::INTERVAL) + (p_duration || ' minutes')::INTERVAL)::TIME as slot_end,
        a.staff_id,
        s.name as staff_name
    FROM availability_slots a
    LEFT JOIN staff s ON a.staff_id = s.id
    WHERE a.provider_id = p_provider_id
    AND (
        (a.is_recurring = TRUE AND a.day_of_week = v_day_of_week)
        OR
        (a.is_recurring = FALSE AND a.specific_date = p_date)
    )
    AND a.is_available = TRUE
    AND NOT EXISTS (
        SELECT 1 FROM bookings b
        WHERE b.staff_id = a.staff_id
        AND b.booking_date = p_date
        AND b.status NOT IN ('cancelled')
        AND (
            generate_series(a.start_time, a.end_time - (p_duration || ' minutes')::INTERVAL, (p_duration || ' minutes')::INTERVAL),
            generate_series(a.start_time, a.end_time - (p_duration || ' minutes')::INTERVAL, (p_duration || ' minutes')::INTERVAL) + (p_duration || ' minutes')::INTERVAL
        ) OVERLAPS (b.start_time, b.end_time)
    )
    ORDER BY slot_start;
END;
$$ LANGUAGE plpgsql;
