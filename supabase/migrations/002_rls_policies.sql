-- =============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE availability_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- =============================================
-- PROFILES POLICIES
-- =============================================

-- Users can view their own profile
CREATE POLICY "Users can view own profile"
    ON profiles FOR SELECT
    USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
    ON profiles FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- Anyone can view customer profiles (limited info)
CREATE POLICY "Anyone can view customer profiles"
    ON profiles FOR SELECT
    USING (role = 'customer');

-- Admins can view all profiles
CREATE POLICY "Admins can view all profiles"
    ON profiles FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM profiles
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- =============================================
-- PROVIDERS POLICIES
-- =============================================

-- Anyone can view active providers
CREATE POLICY "Anyone can view active providers"
    ON providers FOR SELECT
    USING (is_active = TRUE);

-- Provider owners can view their own providers
CREATE POLICY "Owners can view own providers"
    ON providers FOR SELECT
    USING (user_id = auth.uid());

-- Provider owners can insert providers
CREATE POLICY "Users can create providers"
    ON providers FOR INSERT
    WITH CHECK (user_id = auth.uid());

-- Provider owners can update their own providers
CREATE POLICY "Owners can update own providers"
    ON providers FOR UPDATE
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

-- Admins can do anything with providers
CREATE POLICY "Admins can manage all providers"
    ON providers FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM profiles
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- =============================================
-- SERVICES POLICIES
-- =============================================

-- Anyone can view active services
CREATE POLICY "Anyone can view active services"
    ON services FOR SELECT
    USING (
        is_active = TRUE
        AND EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = services.provider_id
            AND providers.is_active = TRUE
        )
    );

-- Provider owners can view all their services
CREATE POLICY "Providers can view own services"
    ON services FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = services.provider_id
            AND providers.user_id = auth.uid()
        )
    );

-- Provider owners can insert services
CREATE POLICY "Providers can create services"
    ON services FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = services.provider_id
            AND providers.user_id = auth.uid()
        )
    );

-- Provider owners can update their services
CREATE POLICY "Providers can update own services"
    ON services FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = services.provider_id
            AND providers.user_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = services.provider_id
            AND providers.user_id = auth.uid()
        )
    );

-- Provider owners can delete their services
CREATE POLICY "Providers can delete own services"
    ON services FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = services.provider_id
            AND providers.user_id = auth.uid()
        )
    );

-- =============================================
-- STAFF POLICIES
-- =============================================

-- Anyone can view active staff
CREATE POLICY "Anyone can view active staff"
    ON staff FOR SELECT
    USING (
        is_active = TRUE
        AND EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = staff.provider_id
            AND providers.is_active = TRUE
        )
    );

-- Provider owners can manage their staff
CREATE POLICY "Providers can manage own staff"
    ON staff FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = staff.provider_id
            AND providers.user_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = staff.provider_id
            AND providers.user_id = auth.uid()
        )
    );

-- =============================================
-- AVAILABILITY SLOTS POLICIES
-- =============================================

-- Anyone can view available slots
CREATE POLICY "Anyone can view available slots"
    ON availability_slots FOR SELECT
    USING (
        is_available = TRUE
        AND EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = availability_slots.provider_id
            AND providers.is_active = TRUE
        )
    );

-- Provider owners can manage their availability
CREATE POLICY "Providers can manage own availability"
    ON availability_slots FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = availability_slots.provider_id
            AND providers.user_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = availability_slots.provider_id
            AND providers.user_id = auth.uid()
        )
    );

-- =============================================
-- BOOKINGS POLICIES
-- =============================================

-- Customers can view their own bookings
CREATE POLICY "Customers can view own bookings"
    ON bookings FOR SELECT
    USING (customer_id = auth.uid());

-- Providers can view bookings for their services
CREATE POLICY "Providers can view own bookings"
    ON bookings FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = bookings.provider_id
            AND providers.user_id = auth.uid()
        )
    );

-- Authenticated users can create bookings
CREATE POLICY "Users can create bookings"
    ON bookings FOR INSERT
    WITH CHECK (
        auth.uid() IS NOT NULL
        AND customer_id = auth.uid()
    );

-- Customers can update their own pending bookings
CREATE POLICY "Customers can update own pending bookings"
    ON bookings FOR UPDATE
    USING (
        customer_id = auth.uid()
        AND status = 'pending'
    )
    WITH CHECK (
        customer_id = auth.uid()
    );

-- Providers can update bookings for their services
CREATE POLICY "Providers can update own bookings"
    ON bookings FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = bookings.provider_id
            AND providers.user_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM providers
            WHERE providers.id = bookings.provider_id
            AND providers.user_id = auth.uid()
        )
    );

-- Admins can manage all bookings
CREATE POLICY "Admins can manage all bookings"
    ON bookings FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM profiles
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- =============================================
-- REVIEWS POLICIES
-- =============================================

-- Anyone can view reviews
CREATE POLICY "Anyone can view reviews"
    ON reviews FOR SELECT
    USING (TRUE);

-- Customers can create reviews for their completed bookings
CREATE POLICY "Customers can create reviews"
    ON reviews FOR INSERT
    WITH CHECK (
        customer_id = auth.uid()
        AND EXISTS (
            SELECT 1 FROM bookings
            WHERE bookings.id = reviews.booking_id
            AND bookings.customer_id = auth.uid()
            AND bookings.status = 'completed'
        )
    );

-- Customers can update their own reviews
CREATE POLICY "Customers can update own reviews"
    ON reviews FOR UPDATE
    USING (customer_id = auth.uid())
    WITH CHECK (customer_id = auth.uid());

-- Customers can delete their own reviews
CREATE POLICY "Customers can delete own reviews"
    ON reviews FOR DELETE
    USING (customer_id = auth.uid());

-- =============================================
-- NOTIFICATIONS POLICIES
-- =============================================

-- Users can view their own notifications
CREATE POLICY "Users can view own notifications"
    ON notifications FOR SELECT
    USING (user_id = auth.uid());

-- Users can update their own notifications (mark as read)
CREATE POLICY "Users can update own notifications"
    ON notifications FOR UPDATE
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

-- System can create notifications for users
CREATE POLICY "System can create notifications"
    ON notifications FOR INSERT
    WITH CHECK (TRUE);

-- Users can delete their own notifications
CREATE POLICY "Users can delete own notifications"
    ON notifications FOR DELETE
    USING (user_id = auth.uid());

-- =============================================
-- STORAGE POLICIES (for file uploads)
-- =============================================

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES
    ('avatars', 'avatars', true),
    ('provider-images', 'provider-images', true),
    ('service-images', 'service-images', true)
ON CONFLICT (id) DO NOTHING;

-- Avatar policies
CREATE POLICY "Anyone can view avatars"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'avatars'
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can update their own avatar"
    ON storage.objects FOR UPDATE
    USING (
        bucket_id = 'avatars'
        AND auth.uid()::text = (storage.foldername(name))[1]
    );

-- Provider images policies
CREATE POLICY "Anyone can view provider images"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'provider-images');

CREATE POLICY "Providers can upload images"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'provider-images'
        AND EXISTS (
            SELECT 1 FROM providers
            WHERE providers.user_id = auth.uid()
        )
    );

-- Service images policies
CREATE POLICY "Anyone can view service images"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'service-images');

CREATE POLICY "Providers can upload service images"
    ON storage.objects FOR INSERT
    WITH CHECK (
        bucket_id = 'service-images'
        AND EXISTS (
            SELECT 1 FROM providers
            WHERE providers.user_id = auth.uid()
        )
    );
