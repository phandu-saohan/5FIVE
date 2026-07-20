import { createClient } from '@supabase/supabase-js';

// Access Supabase credentials securely
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

// Lazy initialization of Supabase Client to avoid startup crashes if keys are blank
let supabaseClient: any = null;

export function getSupabase() {
  if (!isSupabaseConfigured) {
    return null;
  }
  if (!supabaseClient) {
    try {
      supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
    } catch (e) {
      console.error('Failed to initialize Supabase client:', e);
    }
  }
  return supabaseClient;
}

// SQL Schema code for users to copy-paste into Supabase SQL Editor
export const SUPABASE_SQL_SCHEMA = `-- 1. Tạo bảng Kỹ thuật viên (technicians)
CREATE TABLE IF NOT EXISTS public.technicians (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  rating NUMERIC DEFAULT 5.0,
  reviews_count INTEGER DEFAULT 0,
  image TEXT,
  detailed_reviews JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tạo bảng Yêu cầu sửa chữa (repair_requests)
CREATE TABLE IF NOT EXISTS public.repair_requests (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  region TEXT NOT NULL,
  category TEXT NOT NULL,
  device TEXT NOT NULL,
  preferred_time TEXT NOT NULL,
  description TEXT,
  notes TEXT,
  status INTEGER DEFAULT 1, -- 1 đến 10
  materials JSONB DEFAULT '[]'::jsonb,
  technician JSONB, -- Thông tin thợ được gán
  created_at TEXT NOT NULL,
  before_image TEXT,
  after_image TEXT,
  has_warranty BOOLEAN DEFAULT FALSE,
  rating JSONB, -- Đánh giá của khách hàng
  db_created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tạo bảng Nhật ký hoạt động (system_logs)
CREATE TABLE IF NOT EXISTS public.system_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email TEXT,
  role TEXT,
  action TEXT NOT NULL,
  details TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Chèn dữ liệu mẫu cho Kỹ thuật viên
INSERT INTO public.technicians (id, name, role, rating, reviews_count, image, detailed_reviews)
VALUES 
('tech-1', 'Nguyễn Văn An', 'Chuyên viên Điện lạnh', 5.0, 489, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC5tlsUJnTmtftFJDOcQ7H_bNaNPG8xGqgdS1RxJrkFd1v5BAHOupnMchh2Z_TURhbFtTg__645cK_JnH55_Px3zeTFff900KFm9Jgf9qKTX2sS0l7CY7drDvPum8ATz23DIqCo4piRs8p9-nMZJ_8QF_PM5SBjPYQ-EMz48yol5W_jP6C18qFyBgxuKVv-J52kKldtdXo-qAcY2STfQ1c0QS6rzi81GkWF2wBpGX0KrlPGdlyzuCKGbS8LANWFoXZWb1WYp30yQ', '[{"id": "REV-01", "reviewerName": "Nguyễn Văn Hùng", "rating": 5, "comment": "Thợ nhiệt tình, tay nghề cao, lắp đặt thiết bị nhanh chóng.", "date": "2026-07-18"}]'::jsonb),
('tech-2', 'Nguyễn Quốc Tuấn', 'Kỹ thuật viên Điện dân dụng', 4.9, 215, 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=300', '[]'::jsonb),
('tech-3', 'Phạm Minh Quân', 'Kỹ thuật viên Điện nước', 4.8, 128, 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=300', '[]'::jsonb)
ON CONFLICT (id) DO NOTHING;
`;
