'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wrench,
  Flame,
  CheckCircle2,
  Clock,
  CreditCard,
  CloudUpload,
  Send,
  Headphones,
  ClipboardList,
  Receipt,
  Phone,
  MessageSquare,
  History,
  Calendar,
  Home,
  AlertTriangle,
  ShieldCheck,
  Filter,
  Download,
  AlertCircle,
  ChevronRight,
  User,
  UserCheck,
  MapPin,
  Compass,
  Star,
  Check,
  Building,
  Briefcase,
  Sliders,
  Settings,
  Menu,
  X,
  Map,
  XCircle,
  HelpCircle,
  Bell,
  BellRing,
  Truck,
  Play,
  Pause,
  RotateCcw,
  Navigation,
  RefreshCw,
  Trash2,
  Plus,
  Users,
  BarChart,
  DollarSign,
  Activity,
  Sparkles,
  Database,
  Lock,
  LogIn,
  LogOut
} from 'lucide-react';

import { SUPABASE_SQL_SCHEMA } from '@/lib/supabase';

// Define the structure of a Review
interface Review {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
}

interface LiveNotification {
  id: string;
  title: string;
  message: string;
  type: 'arrival' | 'completion' | 'info' | 'system';
  timestamp: string;
}

// Define the structure of a Repair Request
interface RepairRequest {
  id: string;
  name: string;
  phone: string;
  address: string;
  region: string;
  category: string;
  device: string;
  preferredTime: string;
  description: string;
  notes: string;
  status: number; // 1 to 10
  materials: { name: string; cost: number }[];
  technician: {
    name: string;
    role: string;
    rating: number;
    reviews: number;
    image: string;
    detailedReviews?: Review[];
  };
  createdAt: string;
  beforeImage?: string;
  afterImage?: string;
  hasWarranty?: boolean;
  rating?: {
    stars: number;
    comment: string;
    createdAt: string;
  };
}

const INITIAL_REQUESTS: RepairRequest[] = [
  {
    id: 'AF-2026-000125',
    name: 'Nguyen Van A',
    phone: '0905 123 456',
    address: '123 Trần Hưng Đạo, TT. Châu Ổ, Bình Sơn, Quảng Ngãi',
    region: 'binhson',
    category: 'appliance',
    device: 'Máy giặt Samsung',
    preferredTime: '2026-07-20T09:00',
    description: 'Máy giặt không thoát nước, phát tiếng động lạ khi vắt.',
    notes: 'Liên hệ trước khi đến 15 phút.',
    status: 6, // Đang sửa chữa
    materials: [
      { name: 'Bơm thoát nước Samsung', cost: 450000 },
      { name: 'Vệ sinh lồng giặt', cost: 150000 },
      { name: 'Công thợ', cost: 200000 }
    ],
    technician: {
      name: 'Nguyễn Văn An',
      role: 'Chuyên viên Điện lạnh',
      rating: 5,
      reviews: 489,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC5tlsUJnTmtftFJDOcQ7H_bNaNPG8xGqgdS1RxJrkFd1v5BAHOupnMchh2Z_TURhbFtTg__645cK_JnH55_Px3zeTFff900KFm9Jgf9qKTX2sS0l7CY7drDvPum8ATz23DIqCo4piRs8p9-nMZJ_8QF_PM5SBjPYQ-EMz48yol5W_jP6C18qFyBgxuKVv-J52kKldtdXo-qAcY2STfQ1c0QS6rzi81GkWF2wBpGX0KrlPGdlyzuCKGbS8LANWFoXZWb1WYp30yQ',
      detailedReviews: [
        {
          id: 'REV-01',
          reviewerName: 'Nguyễn Văn Hùng',
          rating: 5,
          comment: 'Thợ nhiệt tình, tay nghề cao, lắp đặt thiết bị nhanh chóng và dọn dẹp sạch sẽ trước khi về. Rất hài lòng!',
          date: '2026-07-18'
        },
        {
          id: 'REV-02',
          reviewerName: 'Trần Thị Lan',
          rating: 5,
          comment: 'Sửa đúng lỗi máy giặt kêu to. Giá cả rõ ràng đúng như báo giá niêm yết của A Five.',
          date: '2026-07-17'
        },
        {
          id: 'REV-03',
          reviewerName: 'Lê Hoàng Nam',
          rating: 5,
          comment: 'Kỹ thuật viên chuyên nghiệp, tư vấn thêm cách sử dụng máy giặt bền hơn. Đánh giá 5 sao!',
          date: '2026-07-15'
        }
      ]
    },
    createdAt: '2026-07-19'
  },
  {
    id: 'AF-2024-101201',
    name: 'Nguyen Van A',
    phone: '0905 123 456',
    address: '123 Trần Hưng Đạo, TT. Châu Ổ, Bình Sơn, Quảng Ngãi',
    region: 'binhson',
    category: 'elec',
    device: 'Hệ thống điện bếp ăn',
    preferredTime: '2024-10-12T09:00',
    description: 'Sửa chữa và thay thế aptomat tổng bếp, khắc phục chập cháy đường dây cũ.',
    notes: 'Yêu cầu thợ mang thiết bị đo chuyên dụng.',
    status: 10, // Đã hoàn thành
    materials: [
      { name: 'Aptomat Panasonic 40A', cost: 450000 },
      { name: 'Dây điện đơn Cadivi 4.0', cost: 350000 },
      { name: 'Công thợ sửa mạch chập', cost: 400000 }
    ],
    technician: {
      name: 'Nguyễn Quốc Tuấn',
      role: 'Kỹ thuật viên Điện dân dụng',
      rating: 4.9,
      reviews: 215,
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=300',
      detailedReviews: []
    },
    createdAt: '2024-10-12',
    beforeImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3SiKIiaOkSBzGzYcnuuCWw1avehVNqObPO6mDqnGNH2lFS0_DMkeR3z-mwqI4mG5YyRoyB1cmRgnYcvDqgQ6pIyl8yuR_CZcdfImB6tVbeLAI2al6GDj86duI-hEzpOsBz4pZQ6R15LUbDbeERKbkJ0RLbs48jfiZ5X6yS5jn8_oB7M1cAFo2jcl7Hs_iD2APsS3fjFG8XP4LEijK1VSP81_TnRS57ntIPO82O1_0YbX5czpyHeSCkTNqiCeQtEGa5YlK8rxyvQ',
    afterImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0rhuMAKjuA8rpHLyiNKpEilCdZwS7HWH7Dh_nD0HeBnnWek-kXXfHfw3AUiaogfrqJetxuOvA0vum6wUxmhKDDOu4ah2ejYSkuERefM-lqxcsWzURCkJCamcKL6uRzFvhc5d5LiEZo4z70VIRCJrfdcAVBAXj-atBaLKofuTtD4T47NKOWxABtT1UyToLWEiUstmHdJKm8BieM--tzUu1BJtkgz2lUbUo7EjjYsASCDOOzepvW-K5jMSOEoEew6dD72o6ZXPFKg',
    hasWarranty: true
  },
  {
    id: 'AF-2023-080502',
    name: 'Nguyen Van A',
    phone: '0905 123 456',
    address: '123 Trần Hưng Đạo, TT. Châu Ổ, Bình Sơn, Quảng Ngãi',
    region: 'binhson',
    category: 'water',
    device: 'Thiết bị vệ sinh nhà tắm',
    preferredTime: '2023-08-05T14:00',
    description: 'Xử lý rò rỉ nước âm tường nhà tắm, thay gioăng cao su vòi sen.',
    notes: 'Cần xử lý gấp trong ngày.',
    status: 10, // Đã hoàn thành
    materials: [
      { name: 'Gioăng cao su & Keo lụa', cost: 150000 },
      { name: 'Công thợ dò rỉ nước', cost: 300000 }
    ],
    technician: {
      name: 'Phạm Minh Quân',
      role: 'Kỹ thuật viên Điện nước tiêu biểu',
      rating: 4.8,
      reviews: 128,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG7LpqJBfym2XJSbnu9HFflosa40a2Vq9jh8pwjaKgUDTY7xP1KixqA-ZzKZCCQTzM7wETosUJmegaQQAw9b5TOUMTdd4pqVPc_kH-eer9MGFQd7giR1_tsV_lKwuGRFwGnJVU0ylJK_CJXODrxC2tZt8rjdJ8mjLhlHM6QIQoRnhGhWO2l1iNn_Yg0JtuRSFKKXlJcYj-NtR3U-w0XcPfCv0ScZ1xf7S4tFhYOrxwSEKAgWrKMn__y1xc_UYBNjF9Y-EavYjv9A',
      detailedReviews: []
    },
    createdAt: '2023-08-05',
    beforeImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFAKPOvjWKPgfbPuavKFROFQd_xXh5G5WU3VZUDTcqGx1qlH6J-lGYWPi-G7t54ro5Wal8MH4QBerKOQIaTL9Ro2xwW5318Tv1T6kDC54KsoM-8ew5g7flWf8qKeyeUF9RHi1HwfxOXM1mCmSNgmQNqUJziRVuyWqf1-3YFMsp66SKUWqQjuHoNNKvobTg3KHeKf7r9q4TGIXXVAlrqTR8_RqWNDblkwXKMZohToaOJPd4rw5MrMWOXneZJpKNia-XrTqSfryOtQ',
    afterImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0ya54rOPXZJZvHs1fRXdtABRChX7tG_-hVwI85XO6fO5GOyLy5vo4Wqb09QEsRYVY819Xk-ThgsR6LQDagH85yYZ1qU32NL45piZLR82LoFAVmazcPhN9cPCtzjAXcOKwRHC5o4ZERKyl-9oTy6ggSltwe5iMRW8_ZGRB2vf7wfhaxv7pCJ_6JW1DHQYXdO968lCsXDNe_fBsaKNdoVBqsWZEfhDmV9XYcMJo1aamOVNf5xOiMAC1w-o79lwxb6Koj9CsXLD0sA',
    hasWarranty: false
  }
];

const REPRESENTATIVE_TECHNICIAN = {
  name: 'Phạm Minh Quân',
  role: 'Kỹ thuật viên Điện nước tiêu biểu',
  rating: 4.8,
  reviews: 128,
  image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG7LpqJBfym2XJSbnu9HFflosa40a2Vq9jh8pwjaKgUDTY7xP1KixqA-ZzKZCCQTzM7wETosUJmegaQQAw9b5TOUMTdd4pqVPc_kH-eer9MGFQd7giR1_tsV_lKwuGRFwGnJVU0ylJK_CJXODrxC2tZt8rjdJ8mjLhlHM6QIQoRnhGhWO2l1iNn_Yg0JtuRSFKKXlJcYj-NtR3U-w0XcPfCv0ScZ1xf7S4tFhYOrxwSEKAgWrKMn__y1xc_UYBNjF9Y-EavYjv9A',
  detailedReviews: [
    {
      id: 'REV-04',
      reviewerName: 'Phạm Thanh Hải',
      rating: 5,
      comment: 'Anh Quân hỗ trợ rất nhanh, dò tìm đúng chỗ rò rỉ nước ngầm mà trước đó thợ khác không tìm ra.',
      date: '2026-07-16'
    },
    {
      id: 'REV-05',
      reviewerName: 'Ngô Quốc Khánh',
      rating: 5,
      comment: 'Làm việc cẩn thận, chu đáo, sửa điện an toàn. Có hóa đơn rõ ràng.',
      date: '2026-07-12'
    },
    {
      id: 'REV-06',
      reviewerName: 'Vũ Thị Mai',
      rating: 4.8,
      comment: 'Thái độ phục vụ rất tốt, đúng hẹn. Sẽ tiếp tục ủng hộ dịch vụ của A Five.',
      date: '2026-07-10'
    }
  ]
};

const getDetailedReviews = (techName: string, existingReviews?: Review[]): Review[] => {
  if (existingReviews && existingReviews.length > 0) {
    return existingReviews;
  }
  
  if (techName === 'Nguyễn Văn An') {
    return [
      {
        id: 'REV-01',
        reviewerName: 'Nguyễn Văn Hùng',
        rating: 5,
        comment: 'Thợ nhiệt tình, tay nghề cao, lắp đặt thiết bị nhanh chóng và dọn dẹp sạch sẽ trước khi về. Rất hài lòng!',
        date: '2026-07-18'
      },
      {
        id: 'REV-02',
        reviewerName: 'Trần Thị Lan',
        rating: 5,
        comment: 'Sửa đúng lỗi máy giặt kêu to. Giá cả rõ ràng đúng như báo giá niêm yết của A Five.',
        date: '2026-07-17'
      },
      {
        id: 'REV-03',
        reviewerName: 'Lê Hoàng Nam',
        rating: 5,
        comment: 'Kỹ thuật viên chuyên nghiệp, tư vấn thêm cách sử dụng máy giặt bền hơn. Đánh giá 5 sao!',
        date: '2026-07-15'
      }
    ];
  }
  
  return REPRESENTATIVE_TECHNICIAN.detailedReviews;
};

const ALL_TECHNICIANS = [
  {
    name: 'Nguyễn Văn An',
    role: 'Chuyên viên Điện lạnh',
    rating: 5.0,
    reviews: 489,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC5tlsUJnTmtftFJDOcQ7H_bNaNPG8xGqgdS1RxJrkFd1v5BAHOupnMchh2Z_TURhbFtTg__645cK_JnH55_Px3zeTFff900KFm9Jgf9qKTX2sS0l7CY7drDvPum8ATz23DIqCo4piRs8p9-nMZJ_8QF_PM5SBjPYQ-EMz48yol5W_jP6C18qFyBgxuKVv-J52kKldtdXo-qAcY2STfQ1c0QS6rzi81GkWF2wBpGX0KrlPGdlyzuCKGbS8LANWFoXZWb1WYp30yQ',
    category: 'appliance',
    specialtyTags: ['Lắp đặt điều hòa', 'Sửa bo mạch tủ lạnh', 'Vệ sinh máy giặt', 'Bảo trì tủ đông'],
    experience: '8 năm',
    status: 'online', // online = Sẵn sàng, busy = Đang bận, away = Đang di chuyển
    bio: 'Từng làm việc tại trung tâm bảo hành lớn của LG và Samsung. Chuyên khắc phục các lỗi bo mạch phức tạp của điều hòa, tủ lạnh, máy giặt.',
    areas: ['Bình Sơn', 'Sơn Tịnh', 'TP. Quảng Ngãi'],
    detailedReviews: [
      {
        id: 'REV-01',
        reviewerName: 'Nguyễn Văn Hùng',
        rating: 5,
        comment: 'Thợ nhiệt tình, tay nghề cao, lắp đặt thiết bị nhanh chóng và dọn dẹp sạch sẽ trước khi về. Rất hài lòng!',
        date: '2026-07-18'
      },
      {
        id: 'REV-02',
        reviewerName: 'Trần Thị Lan',
        rating: 5,
        comment: 'Sửa đúng lỗi máy giặt kêu to. Giá cả rõ ràng đúng như báo giá niêm yết của A Five.',
        date: '2026-07-17'
      },
      {
        id: 'REV-03',
        reviewerName: 'Lê Hoàng Nam',
        rating: 5,
        comment: 'Kỹ thuật viên chuyên nghiệp, tư vấn thêm cách sử dụng máy giặt bền hơn. Đánh giá 5 sao!',
        date: '2026-07-15'
      }
    ]
  },
  {
    name: 'Phạm Minh Quân',
    role: 'Kỹ thuật viên Điện nước tiêu biểu',
    rating: 4.8,
    reviews: 128,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG7LpqJBfym2XJSbnu9HFflosa40a2Vq9jh8pwjaKgUDTY7xP1KixqA-ZzKZCCQTzM7wETosUJmegaQQAw9b5TOUMTdd4pqVPc_kH-eer9MGFQd7giR1_tsV_lKwuGRFwGnJVU0ylJK_CJXODrxC2tZt8rjdJ8mjLhlHM6QIQoRnhGhWO2l1iNn_Yg0JtuRSFKKXlJcYj-NtR3U-w0XcPfCv0ScZ1xf7S4tFhYOrxwSEKAgWrKMn__y1xc_UYBNjF9Y-EavYjv9A',
    category: 'water',
    specialtyTags: ['Rò rỉ nước ngầm', 'Sửa máy bơm nước', 'Thông tắc lavabo', 'Điện nước âm tường'],
    experience: '6 năm',
    status: 'busy',
    bio: 'Chuyên môn cao về hệ thống cấp thoát nước, có khả năng định vị rò rỉ ngầm bằng máy siêu âm hiện đại mà không cần đục phá.',
    areas: ['TP. Quảng Ngãi', 'Sơn Tịnh', 'Tư Nghĩa'],
    detailedReviews: [
      {
        id: 'REV-04',
        reviewerName: 'Phạm Thanh Hải',
        rating: 5,
        comment: 'Anh Quân hỗ trợ rất nhanh, dò tìm đúng chỗ rò rỉ nước ngầm mà trước đó thợ khác không tìm ra.',
        date: '2026-07-16'
      },
      {
        id: 'REV-05',
        reviewerName: 'Ngô Quốc Khánh',
        rating: 5,
        comment: 'Làm việc cẩn thận, chu đáo, sửa điện an toàn. Có hóa đơn rõ ràng.',
        date: '2026-07-12'
      },
      {
        id: 'REV-06',
        reviewerName: 'Vũ Thị Mai',
        rating: 4.8,
        comment: 'Thái độ phục vụ rất tốt, đúng hẹn. Sẽ tiếp tục ủng hộ dịch vụ của A Five.',
        date: '2026-07-10'
      }
    ]
  },
  {
    name: 'Nguyễn Quốc Tuấn',
    role: 'Kỹ thuật viên Điện dân dụng',
    rating: 4.9,
    reviews: 215,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=300',
    category: 'elec',
    specialtyTags: ['Khắc phục chập điện', 'Đi dây âm tường', 'Lắp tủ điện gia đình', 'Lắp đèn & quạt trần'],
    experience: '5 năm',
    status: 'away',
    bio: 'Chuyên khắc phục các sự cố chập điện âm tường phức tạp, đi lại đường điện cũ nát và lắp đặt thiết bị thông minh theo xu hướng hiện đại.',
    areas: ['Bình Sơn', 'Sơn Tịnh', 'TP. Quảng Ngãi'],
    detailedReviews: [
      {
        id: 'REV-07',
        reviewerName: 'Lê Thanh Bình',
        rating: 5,
        comment: 'Thợ cực kỳ cẩn thận, đo đạc kỹ lưỡng tránh chập điện. Làm việc rất có tâm!',
        date: '2026-07-19'
      },
      {
        id: 'REV-08',
        reviewerName: 'Nguyễn Thị Hoa',
        rating: 4.8,
        comment: 'Rất chuyên nghiệp, giải thích rõ ràng sự cố chập điện và khắc phục triệt để.',
        date: '2026-07-14'
      }
    ]
  },
  {
    name: 'Trần Thanh Hải',
    role: 'Chuyên viên Thiết bị gia dụng & Bếp',
    rating: 4.7,
    reviews: 104,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    category: 'appliance',
    specialtyTags: ['Sửa bếp từ Bosch/Teka', 'Lò vi sóng chập điện', 'Máy rửa chén không thoát nước', 'Nồi cơm cao tần'],
    experience: '7 năm',
    status: 'online',
    bio: 'Am hiểu sâu sắc về các dòng bếp điện, bếp từ Châu Âu và Nhật Bản. Đảm bảo chẩn đoán đúng bệnh, sửa chữa triệt để lỗi và thay thế linh kiện chính hãng.',
    areas: ['Toàn tỉnh Quảng Ngãi'],
    detailedReviews: [
      {
        id: 'REV-10',
        reviewerName: 'Ngô Minh Đức',
        rating: 5,
        comment: 'Bếp từ Bosch nhà mình lỗi bo mạch, anh Hải sửa rất nhanh, linh kiện chuẩn chỉ dùng cực tốt.',
        date: '2026-07-15'
      },
      {
        id: 'REV-11',
        reviewerName: 'Hoàng Ánh Nguyệt',
        rating: 4.5,
        comment: 'Hỗ trợ sửa máy rửa bát ngoài giờ hành chính rất chu đáo, dọn dẹp sạch sẽ.',
        date: '2026-07-11'
      }
    ]
  }
];

// Interactive Route Checkpoints for map simulation
const ROUTE_CHECKPOINTS = [
  { x: 50, y: 190, road: "Trạm Kỹ thuật A Five" },
  { x: 100, y: 140, road: "Đường Hùng Vương" },
  { x: 170, y: 130, road: "Cầu Trà Khúc" },
  { x: 230, y: 180, road: "Đường Quang Trung" },
  { x: 290, y: 140, road: "Ngã tư Phan Đình Phùng" },
  { x: 350, y: 110, road: "Đường Hùng Vương (Bắc Trà Khúc)" },
  { x: 410, y: 150, road: "Đường Trần Hưng Đạo" },
  { x: 450, y: 130, road: "123 Trần Hưng Đạo, Bình Sơn (Nhà khách hàng)" }
];

export default function Page() {
  const [activeTab, setActiveTab] = useState<'home' | 'booking' | 'tracking' | 'profile' | 'team' | 'dashboard'>('home');
  
  const mobileNavItems = [
    { id: 'home', label: 'Trang chủ', icon: Home },
    { id: 'booking', label: 'Đặt lịch', icon: Calendar },
    { id: 'tracking', label: 'Tiến độ', icon: ClipboardList },
    { id: 'team', label: 'Đội ngũ', icon: Users },
    { id: 'profile', label: 'Cá nhân', icon: User },
  ] as const;
  
  // Technician Team page filter states
  const [teamFilter, setTeamFilter] = useState<'all' | 'elec' | 'water' | 'appliance'>('all');
  const [teamSearch, setTeamSearch] = useState('');
  const [teamSort, setTeamSort] = useState<'rating' | 'experience'>('rating');
  
  // Real-time Route Simulation States
  const [isRouteModalOpen, setIsRouteModalOpen] = useState(false);
  const [routeProgress, setRouteProgress] = useState(30); // starts at 30% for a nice realistic mid-transit view
  const [isRoutePlaying, setIsRoutePlaying] = useState(false);

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;
    if (isRoutePlaying) {
      intervalId = setInterval(() => {
        setRouteProgress((prev) => {
          if (prev >= 100) {
            setIsRoutePlaying(false);
            return 100;
          }
          return Math.min(prev + 0.5, 100);
        });
      }, 100);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRoutePlaying]);

  // Find current position of the thợ based on routeProgress
  const getInterpolatedPos = (progress: number) => {
    const totalPoints = ROUTE_CHECKPOINTS.length;
    const index = (progress / 100) * (totalPoints - 1);
    const baseIndex = Math.floor(index);
    const nextIndex = Math.ceil(index);
    const t = index - baseIndex;
    
    const currentPoint = ROUTE_CHECKPOINTS[baseIndex];
    const nextPoint = ROUTE_CHECKPOINTS[nextIndex];
    
    if (!nextPoint) return { x: currentPoint.x, y: currentPoint.y, road: currentPoint.road };
    
    return {
      x: currentPoint.x + (nextPoint.x - currentPoint.x) * t,
      y: currentPoint.y + (nextPoint.y - currentPoint.y) * t,
      road: currentPoint.road
    };
  };

  const getSpeed = (progress: number) => {
    if (progress >= 100) return 0;
    const baseSpeed = 35;
    const wave = Math.sin(progress * 0.5) * 5;
    const noise = (Math.floor(progress) % 3) - 1.5;
    return Math.round(baseSpeed + wave + noise);
  };

  const getETA = (progress: number) => {
    const remaining = 12 * (1 - progress / 100);
    const minutes = Math.floor(remaining);
    const seconds = Math.round((remaining - minutes) * 60);
    return { minutes, seconds };
  };

  const getDistance = (progress: number) => {
    const remaining = 4.2 * (1 - progress / 100);
    return remaining.toFixed(1);
  };
  
  // Real-time notification simulation system states
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [toastNotifications, setToastNotifications] = useState<LiveNotification[]>([]);
  const [isSimulatingSequence, setIsSimulatingSequence] = useState(false);
  const [simStep, setSimStep] = useState(0);

  const triggerNotification = (title: string, message: string, type: 'arrival' | 'completion' | 'info' | 'system') => {
    if (!alertsEnabled) return;
    
    const id = `NOTIF-${Date.now()}-${Math.random()}`;
    const newNotif: LiveNotification = {
      id,
      title,
      message,
      type,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };

    setToastNotifications(prev => [newNotif, ...prev]);

    // Auto dismiss after 6 seconds
    setTimeout(() => {
      setToastNotifications(prev => prev.filter(n => n.id !== id));
    }, 6000);
  };

  const startSimulationSequence = () => {
    if (!alertsEnabled) {
      setAlertsEnabled(true);
    }
    
    setIsSimulatingSequence(true);
    setSimStep(1);
    
    // Step 1: Thợ đang di chuyển
    triggerNotification(
      "Kỹ thuật viên bắt đầu di chuyển", 
      "Kỹ thuật viên Nguyễn Quốc Tuấn đang di chuyển đến địa chỉ của bạn. Dự kiến đến sau 5 phút.", 
      "info"
    );

    // Step 2: Thợ đến nơi
    const t1 = setTimeout(() => {
      setSimStep(2);
      triggerNotification(
        "Kỹ thuật viên đã đến nơi", 
        "Kỹ thuật viên Nguyễn Quốc Tuấn đã có mặt tại 123 Trần Hưng Đạo và bắt đầu kiểm tra sự cố.", 
        "arrival"
      );
    }, 4500);

    // Step 3: Hoàn thành sửa chữa
    const t2 = setTimeout(() => {
      setSimStep(3);
      triggerNotification(
        "Sửa chữa hoàn tất!", 
        "Sửa chữa mạch điện bếp đã hoàn thành xuất sắc. Thiết bị hoạt động ổn định trở lại.", 
        "completion"
      );
    }, 9000);

    // Step 4: Gửi hóa đơn
    const t3 = setTimeout(() => {
      setSimStep(4);
      triggerNotification(
        "Hóa đơn điện tử sẵn sàng", 
        "Hóa đơn mã AF-2026-000125 trị giá 1,200,000 VND đã được xuất. Quý khách có thể thanh toán trực tuyến.", 
        "info"
      );
      setIsSimulatingSequence(false);
      setSimStep(0);
    }, 13500);
  };

  const [currentSlide, setCurrentSlide] = useState(0);

  const HERO_SLIDES = [
    {
      src: '/hero_plumbing.jpg',
      alt: 'Sửa điện nước tại nhà',
    },
    {
      src: '/hero_lighting.jpg',
      alt: 'Lắp đặt đèn chiếu sáng',
    },
    {
      src: '/hero_electrical.jpg',
      alt: 'Kiểm tra hệ thống điện',
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [HERO_SLIDES.length]);

  const [selectedReviewsTech, setSelectedReviewsTech] = useState<{
    name: string;
    role: string;
    rating: number;
    reviews: number;
    image: string;
    detailedReviews: Review[];
  } | null>(null);

  const [customReviews, setCustomReviews] = useState<Record<string, Review[]>>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('afive_custom_reviews');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          return {};
        }
      }
    }
    return {};
  });
  
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [newReviewForm, setNewReviewForm] = useState({
    reviewerName: 'Nguyen Van A',
    rating: 5,
    comment: ''
  });
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const handleAddReview = (techName: string) => {
    if (!newReviewForm.comment.trim()) {
      setReviewError('Vui lòng nhập nhận xét của bạn.');
      return;
    }

    const newReview: Review = {
      id: `REV-${Date.now()}`,
      reviewerName: newReviewForm.reviewerName.trim() || 'Nguyen Van A',
      rating: newReviewForm.rating,
      comment: newReviewForm.comment.trim(),
      date: new Date().toISOString().split('T')[0],
    };

    const updatedReviews = {
      ...customReviews,
      [techName]: [newReview, ...(customReviews[techName] || [])],
    };

    setCustomReviews(updatedReviews);
    if (typeof window !== 'undefined') {
      localStorage.setItem('afive_custom_reviews', JSON.stringify(updatedReviews));
    }

    // Update current selectedReviewsTech state with the new review so it displays immediately
    if (selectedReviewsTech) {
      setSelectedReviewsTech(prev => {
        if (!prev) return null;
        return {
          ...prev,
          reviews: prev.reviews + 1,
          detailedReviews: [newReview, ...prev.detailedReviews]
        };
      });
    }

    setReviewSuccess(true);
    setReviewError('');
    
    // Clear the form for next time (reset rating to 5 but keep the reviewer name)
    setNewReviewForm(prev => ({
      ...prev,
      rating: 5,
      comment: ''
    }));

    // Auto close form view after 2 seconds to show the updated list
    setTimeout(() => {
      setIsWritingReview(false);
      setReviewSuccess(false);
    }, 2000);
  };

  // Order specific rating states
  const [ratingOrder, setRatingOrder] = useState<RepairRequest | null>(null);
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingComment, setRatingComment] = useState('');

  const handleRateOrderSubmit = (orderId: string, stars: number, comment: string) => {
    const targetRequest = requests.find(r => r.id === orderId);
    if (!targetRequest) return;
    
    const techName = targetRequest.technician.name;
    
    // 1. Update order rating in requests state
    const updatedRequests = requests.map(r => {
      if (r.id === orderId) {
        return {
          ...r,
          rating: {
            stars: stars,
            comment: comment,
            createdAt: new Date().toISOString().split('T')[0]
          }
        };
      }
      return r;
    });
    setRequests(updatedRequests);
    if (typeof window !== 'undefined') {
      localStorage.setItem('afive_requests', JSON.stringify(updatedRequests));
    }

    // 2. Add as custom review to the technician
    const newReview: Review = {
      id: `REV-ORDER-${orderId}-${Date.now()}`,
      reviewerName: targetRequest.name || 'Nguyen Van A',
      rating: stars,
      comment: comment.trim() || 'Khách hàng đánh giá đơn hàng hoàn tất.',
      date: new Date().toISOString().split('T')[0],
    };

    const updatedReviews = {
      ...customReviews,
      [techName]: [newReview, ...(customReviews[techName] || [])],
    };

    setCustomReviews(updatedReviews);
    if (typeof window !== 'undefined') {
      localStorage.setItem('afive_custom_reviews', JSON.stringify(updatedReviews));
    }
    
    triggerNotification(
      "Đánh giá thành công",
      `Cảm ơn bạn đã gửi đánh giá ${stars}★ cho thợ ${techName}!`,
      "system"
    );

    // Reset rating form states
    setRatingOrder(null);
    setRatingStars(5);
    setRatingComment('');
  };

  const [requests, setRequests] = useState<RepairRequest[]>(() => {
    if (typeof window !== 'undefined') {
      const localReqs = localStorage.getItem('afive_requests');
      if (localReqs) {
        try {
          return JSON.parse(localReqs);
        } catch (e) {
          return INITIAL_REQUESTS;
        }
      }
    }
    return INITIAL_REQUESTS;
  });
  const [searchQuery, setSearchQuery] = useState('AF-2026-000125');
  const [searchError, setSearchError] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    region: '',
    category: '',
    device: '',
    preferredTime: '',
    description: '',
    notes: '',
    fileName: '',
    preferredTech: ''
  });

  // Feedback State
  const [feedback, setFeedback] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccessId, setBookingSuccessId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // CMS Dashboard & Supabase States
  const [isCmsLoggedIn, setIsCmsLoggedIn] = useState(() => {
    if (typeof window !== 'undefined') {
      return !!localStorage.getItem('afive_cms_session');
    }
    return false;
  });
  const [cmsLoginEmail, setCmsLoginEmail] = useState('');
  const [cmsLoginPassword, setCmsLoginPassword] = useState('');
  const [cmsLoginError, setCmsLoginError] = useState('');
  const [isCmsLoggingIn, setIsCmsLoggingIn] = useState(false);

  const [cmsRole, setCmsRole] = useState<'admin' | 'technician' | 'customer'>(() => {
    if (typeof window !== 'undefined') {
      const session = localStorage.getItem('afive_cms_session');
      if (session) {
        try {
          const parsed = JSON.parse(session);
          return parsed.role || 'admin';
        } catch (e) {
          console.error(e);
        }
      }
    }
    return 'admin';
  });
  const [selectedCmsTech, setSelectedCmsTech] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const session = localStorage.getItem('afive_cms_session');
      if (session) {
        try {
          const parsed = JSON.parse(session);
          return parsed.technicianName || 'Nguyễn Văn An';
        } catch (e) {
          console.error(e);
        }
      }
    }
    return 'Nguyễn Văn An';
  });
  const [cmsSearchQuery, setCmsSearchQuery] = useState('');
  const [cmsStatusFilter, setCmsStatusFilter] = useState<string>('all');
  const [cmsRegionFilter, setCmsRegionFilter] = useState<string>('all');
  
  // Supabase states
  const [supabaseSyncStatus, setSupabaseSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [supabaseSyncError, setSupabaseSyncError] = useState('');
  const [showSqlSchemaModal, setShowSqlSchemaModal] = useState(false);
  const [isSupabaseLoaded, setIsSupabaseLoaded] = useState(false);
  
  // Modal for creating/editing request in CMS
  const [isCmsCreateModalOpen, setIsCmsCreateModalOpen] = useState(false);
  const [isCmsEditModalOpen, setIsCmsEditModalOpen] = useState(false);
  const [cmsEditingRequest, setCmsEditingRequest] = useState<RepairRequest | null>(null);

  // New CMS Form state
  const [cmsForm, setCmsForm] = useState({
    name: '',
    phone: '',
    address: '',
    region: 'binhson',
    category: 'elec',
    device: '',
    preferredTime: '',
    description: '',
    notes: '',
    status: 1,
    technicianName: 'Nguyễn Văn An'
  });

  // Helper to load data from Supabase if configured
  const loadFromSupabase = async () => {
    try {
      const { getSupabase, isSupabaseConfigured } = await import('@/lib/supabase');
      if (!isSupabaseConfigured) return;
      
      const supabase = getSupabase();
      if (!supabase) return;
      
      setSupabaseSyncStatus('syncing');
      
      const { data: requestsData, error: requestsError } = await supabase
        .from('repair_requests')
        .select('*');
        
      if (requestsError) throw requestsError;
      
      const safeParse = (str: any, fallback: any) => {
        if (!str) return fallback;
        if (typeof str === 'object') return str;
        try {
          return JSON.parse(str);
        } catch (e) {
          console.error('Error parsing JSON:', e, str);
          return fallback;
        }
      };

      if (requestsData && requestsData.length > 0) {
        const validRecords = requestsData.filter((r: any) => r && r.id);
        const mappedRequests: RepairRequest[] = validRecords.map((r: any) => ({
          id: r.id,
          name: r.name || '',
          phone: r.phone || '',
          address: r.address || '',
          region: r.region || '',
          category: r.category || '',
          device: r.device || '',
          preferredTime: r.preferred_time || '',
          description: r.description || '',
          notes: r.notes || '',
          status: r.status || 1,
          materials: safeParse(r.materials, []),
          technician: safeParse(r.technician, {
            name: 'Chưa phân công',
            role: 'Kỹ thuật viên',
            rating: 5,
            reviews: 0,
            image: ''
          }),
          createdAt: r.created_at || new Date().toISOString().split('T')[0],
          beforeImage: r.before_image || undefined,
          afterImage: r.after_image || undefined,
          hasWarranty: r.has_warranty || false,
          rating: safeParse(r.rating, undefined)
        }));
        
        setRequests(mappedRequests);
        localStorage.setItem('afive_requests', JSON.stringify(mappedRequests));
      } else if (requestsData && requestsData.length === 0) {
        // Table is empty, seed it with current local requests
        console.log('Supabase table is empty. Auto-seeding table with local requests...');
        const localReqs = localStorage.getItem('afive_requests');
        const currentReqs = localReqs ? JSON.parse(localReqs) : requests;
        await syncToSupabase(currentReqs);
      }
      setSupabaseSyncStatus('success');
      setIsSupabaseLoaded(true);
    } catch (err: any) {
      console.error('Supabase load error:', err);
      setSupabaseSyncStatus('error');
      
      // Provide actionable troubleshooting instructions for common errors
      let errorMsg = err.message || 'Lỗi kết nối bảng biểu.';
      if (errorMsg.includes('relation') && errorMsg.includes('does not exist')) {
        errorMsg = 'Bảng public.repair_requests chưa tồn tại trong cơ sở dữ liệu Supabase của bạn. Bạn hãy nhấn "Xem SQL Schema" và chạy mã SQL trong Supabase SQL Editor.';
      } else if (errorMsg.includes('Invalid API key') || errorMsg.includes('JWT')) {
        errorMsg = 'Khóa Supabase API Key (Anon Key) hoặc URL không hợp lệ. Vui lòng kiểm tra lại cấu hình biến môi trường.';
      } else if (errorMsg.includes('Fetch failed') || errorMsg.includes('Failed to fetch')) {
        errorMsg = 'Không thể kết nối đến máy chủ Supabase. Vui lòng kiểm tra kết nối mạng hoặc URL Supabase của bạn.';
      } else {
        errorMsg = `Lỗi Supabase: ${errorMsg}. Đảm bảo bạn đã chạy đầy đủ mã SQL Schema và cấu hình biến môi trường đúng cách.`;
      }
      setSupabaseSyncError(errorMsg);
    }
  };

  // Helper to save requests to Supabase
  const syncToSupabase = async (updatedRequests: RepairRequest[]) => {
    try {
      const { getSupabase, isSupabaseConfigured } = await import('@/lib/supabase');
      if (!isSupabaseConfigured) return;
      
      const supabase = getSupabase();
      if (!supabase) return;
      
      setSupabaseSyncStatus('syncing');
      
      const payload = updatedRequests.map(r => ({
        id: r.id,
        name: r.name,
        phone: r.phone,
        address: r.address,
        region: r.region,
        category: r.category,
        device: r.device,
        preferred_time: r.preferredTime,
        description: r.description || '',
        notes: r.notes || '',
        status: r.status,
        materials: typeof r.materials === 'string' ? r.materials : JSON.stringify(r.materials),
        technician: typeof r.technician === 'string' ? r.technician : JSON.stringify(r.technician),
        created_at: r.createdAt,
        before_image: r.beforeImage || null,
        after_image: r.afterImage || null,
        has_warranty: r.hasWarranty || false,
        rating: r.rating ? JSON.stringify(r.rating) : null
      }));
      
      const { error } = await supabase
        .from('repair_requests')
        .upsert(payload, { onConflict: 'id' });
        
      if (error) throw error;
      setSupabaseSyncStatus('success');
    } catch (err: any) {
      console.error('Supabase sync error:', err);
      setSupabaseSyncStatus('error');
      setSupabaseSyncError(err.message || 'Lỗi ghi đè bảng biểu. Hãy chắc chắn bảng public.repair_requests tồn tại.');
    }
  };

  const handleCmsLogin = async (e?: React.FormEvent, customEmail?: string, customPassword?: string) => {
    if (e) e.preventDefault();
    const email = customEmail || cmsLoginEmail;
    const password = customPassword || cmsLoginPassword;
    
    setCmsLoginError('');
    setIsCmsLoggingIn(true);
    
    // Simulate real auth validation with a gorgeous loader
    setTimeout(() => {
      let matchedRole: 'admin' | 'technician' | 'customer' | null = null;
      let matchedTechName = 'Nguyễn Văn An';
      
      const cleanEmail = email.trim().toLowerCase();
      
      if (cleanEmail === 'admin@afive.vn' && password === 'admin123') {
        matchedRole = 'admin';
      } else if (cleanEmail === 'tech@afive.vn' && password === 'tech123') {
        matchedRole = 'technician';
        matchedTechName = 'Nguyễn Văn An';
      } else if (cleanEmail === 'customer@afive.vn' && password === 'customer123') {
        matchedRole = 'customer';
      } else {
        setIsCmsLoggingIn(false);
        setCmsLoginError('Email hoặc mật khẩu không chính xác. Vui lòng dùng tài khoản mẫu bên dưới.');
        return;
      }
      
      // Store session
      const sessionObj = {
        role: matchedRole,
        technicianName: matchedTechName,
        email: cleanEmail,
        loginTime: new Date().toISOString()
      };
      
      localStorage.setItem('afive_cms_session', JSON.stringify(sessionObj));
      setIsCmsLoggedIn(true);
      setCmsRole(matchedRole);
      setSelectedCmsTech(matchedTechName);
      setIsCmsLoggingIn(false);
      
      triggerNotification(
        "Đăng nhập thành công!",
        `Chào mừng quay trở lại hệ thống với quyền hạn: ${
          matchedRole === 'admin' ? 'Quản trị viên (Admin)' :
          matchedRole === 'technician' ? 'Kỹ thuật viên' : 'Khách hàng'
        }`,
        "system"
      );
    }, 1200);
  };

  const handleCmsLogout = () => {
    localStorage.removeItem('afive_cms_session');
    setIsCmsLoggedIn(false);
    setCmsLoginEmail('');
    setCmsLoginPassword('');
    triggerNotification(
      "Đã đăng xuất",
      "Bạn đã rời khỏi phiên đăng nhập quản trị hệ thống.",
      "info"
    );
  };

  // Initialize localStorage if empty & load from Supabase
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const localReqs = localStorage.getItem('afive_requests');
      if (!localReqs) {
        localStorage.setItem('afive_requests', JSON.stringify(INITIAL_REQUESTS));
      }
    }
    
    // Load asynchronously after first render to prevent synchronous cascading renders
    const timer = setTimeout(() => {
      loadFromSupabase();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Compute trackedRequest as derived state from requests & searchQuery
  const trackedRequest = requests.find(
    r => r.id.toLowerCase() === searchQuery.trim().toLowerCase() || 
         r.phone.replace(/\s+/g, '') === searchQuery.trim().replace(/\s+/g, '')
  ) || null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackedRequest) {
      setSearchError('');
    } else {
      setSearchError('Không tìm thấy yêu cầu hoặc số điện thoại phù hợp. Vui lòng kiểm tra lại!');
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address || !formData.region || !formData.category) {
      alert('Vui lòng điền đầy đủ các thông tin bắt buộc (*).');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newId = `AF-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      const newRequest: RepairRequest = {
        id: newId,
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        region: formData.region,
        category: formData.category,
        device: formData.device || 'Chưa xác định',
        preferredTime: formData.preferredTime || new Date().toISOString(),
        description: formData.description || 'Sửa chữa tại nhà',
        notes: formData.notes,
        status: 1, // Đã tiếp nhận
        materials: [
          { name: 'Phí kiểm tra & tư vấn ban đầu', cost: 0 },
          { name: 'Hỗ trợ kỹ thuật tại chỗ', cost: 150000 }
        ],
        technician: formData.preferredTech && ALL_TECHNICIANS.find(t => t.name === formData.preferredTech) 
          ? {
              name: ALL_TECHNICIANS.find(t => t.name === formData.preferredTech)!.name,
              role: ALL_TECHNICIANS.find(t => t.name === formData.preferredTech)!.role,
              rating: ALL_TECHNICIANS.find(t => t.name === formData.preferredTech)!.rating,
              reviews: ALL_TECHNICIANS.find(t => t.name === formData.preferredTech)!.reviews,
              image: ALL_TECHNICIANS.find(t => t.name === formData.preferredTech)!.image,
              detailedReviews: ALL_TECHNICIANS.find(t => t.name === formData.preferredTech)!.detailedReviews
            }
          : {
              name: 'Phạm Minh Quân',
              role: 'Kỹ thuật viên Điện nước',
              rating: 4.8,
              reviews: 128,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG7LpqJBfym2XJSbnu9HFflosa40a2Vq9jh8pwjaKgUDTY7xP1KixqA-ZzKZCCQTzM7wETosUJmegaQQAw9b5TOUMTdd4pqVPc_kH-eer9MGFQd7giR1_tsV_lKwuGRFwGnJVU0ylJK_CJXODrxC2tZt8rjdJ8mjLhlHM6QIQoRnhGhWO2l1iNn_Yg0JtuRSFKKXlJcYj-NtR3U-w0XcPfCv0ScZ1xf7S4tFhYOrxwSEKAgWrKMn__y1xc_UYBNjF9Y-EavYjv9A',
              detailedReviews: REPRESENTATIVE_TECHNICIAN.detailedReviews
            },
        createdAt: new Date().toISOString().split('T')[0]
      };

      const updated = [newRequest, ...requests];
      setRequests(updated);
      localStorage.setItem('afive_requests', JSON.stringify(updated));
      
      // Auto-sync new booking to Supabase
      syncToSupabase(updated);
      
      setBookingSuccessId(newId);
      setIsSubmitting(false);

      // Reset form
      setFormData({
        name: '',
        phone: '',
        address: '',
        region: '',
        category: '',
        device: '',
        preferredTime: '',
        description: '',
        notes: '',
        fileName: '',
        preferredTech: ''
      });
    }, 1200);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setFeedbackSuccess(true);
    setTimeout(() => {
      setFeedback('');
      setFeedbackSuccess(false);
    }, 4000);
  };

  // Helper to change step status dynamically for demo tracking purposes
  const advanceStep = (requestId: string) => {
    const updated = requests.map(r => {
      if (r.id === requestId) {
        const nextStatus = r.status < 10 ? r.status + 1 : 1;
        return { ...r, status: nextStatus };
      }
      return r;
    });
    setRequests(updated);
    localStorage.setItem('afive_requests', JSON.stringify(updated));
  };

  const statusNames = [
    'Đã tiếp nhận',
    'Đang liên hệ',
    'Đã xếp lịch',
    'Kỹ thuật đến',
    'Kiểm tra lỗi',
    'Đang sửa chữa',
    'Nghiệm thu',
    'Thanh toán',
    'Kích hoạt BH',
    'Đã hoàn thành'
  ];

  return (
    <div className="min-h-screen bg-[#f9f9fc] text-[#1a1c1e] font-sans relative flex flex-col selection:bg-[#a9c1ff]/30 selection:text-[#00357f]">
      
      {/* Dynamic Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#c3c6d5]/30 h-20 flex items-center transition-all duration-300">
        <div className="flex justify-between items-center w-full px-6 max-w-7xl mx-auto h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => { setActiveTab('home'); }} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-[#00357f] flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform">
              A5
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-bold text-lg md:text-xl text-[#00357f] tracking-tight leading-none">
                A FIVE
              </span>
              <span className="text-[10px] font-sans uppercase tracking-widest text-[#737784] font-medium leading-tight">
                HOME CARE
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => { setActiveTab('home'); }}
              className={`text-sm font-semibold transition-colors duration-200 relative py-1 ${
                activeTab === 'home' 
                  ? 'text-[#00357f] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#00357f]' 
                  : 'text-[#434653] hover:text-[#00357f]'
              }`}
            >
              Trang Chủ
            </button>
            <button
              onClick={() => { setActiveTab('booking'); }}
              className={`text-sm font-semibold transition-colors duration-200 relative py-1 ${
                activeTab === 'booking' 
                  ? 'text-[#00357f] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#00357f]' 
                  : 'text-[#434653] hover:text-[#00357f]'
              }`}
            >
              Yêu Cầu Sửa Chữa
            </button>
            <button
              onClick={() => { setActiveTab('tracking'); }}
              className={`text-sm font-semibold transition-colors duration-200 relative py-1 ${
                activeTab === 'tracking' 
                  ? 'text-[#00357f] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#00357f]' 
                  : 'text-[#434653] hover:text-[#00357f]'
              }`}
            >
              Tra Cứu Tiến Độ
            </button>
            <button
              onClick={() => { setActiveTab('team'); }}
              className={`text-sm font-semibold transition-colors duration-200 relative py-1 ${
                activeTab === 'team' 
                  ? 'text-[#00357f] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#00357f]' 
                  : 'text-[#434653] hover:text-[#00357f]'
              }`}
            >
              Đội Ngũ Kỹ Thuật
            </button>
            <button
              onClick={() => { setActiveTab('profile'); }}
              className={`text-sm font-semibold transition-colors duration-200 relative py-1 ${
                activeTab === 'profile' 
                  ? 'text-[#00357f] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#00357f]' 
                  : 'text-[#434653] hover:text-[#00357f]'
              }`}
            >
              Hồ Sơ & Lịch Sử
            </button>
          </div>

          {/* Contact and CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:0834035859" 
              className="text-[#00357f] font-semibold text-sm hover:bg-[#eeeef0]/60 px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4" /> 0834 03 58 59
            </a>
            <button
              onClick={() => { 
                setActiveTab('dashboard'); 
                triggerNotification(
                  "Truy cập CMS Quản trị",
                  "Bạn đã được điều hướng đến trang quản trị phân quyền Admin, kỹ thuật viên và khách hàng.",
                  "info"
                );
              }}
              className="bg-gradient-to-r from-[#00357f] to-[#fd8b00] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl hover:shadow-md transition-all active:scale-[0.98] flex items-center gap-1.5 shadow-sm"
            >
              <LogIn className="w-4 h-4" /> Đăng nhập quản trị
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#434653] hover:text-[#00357f] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.15 }}
            className="fixed top-20 left-0 right-0 bg-white z-40 border-b border-[#c3c6d5]/30 shadow-lg md:hidden p-6"
          >
            <div className="flex flex-col gap-4">
              <button
                onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
                className={`text-left font-bold text-base py-2 ${activeTab === 'home' ? 'text-[#00357f]' : 'text-[#434653]'}`}
              >
                Trang Chủ
              </button>
              <button
                onClick={() => { setActiveTab('booking'); setMobileMenuOpen(false); }}
                className={`text-left font-bold text-base py-2 ${activeTab === 'booking' ? 'text-[#00357f]' : 'text-[#434653]'}`}
              >
                Yêu Cầu Sửa Chữa
              </button>
              <button
                onClick={() => { setActiveTab('tracking'); setMobileMenuOpen(false); }}
                className={`text-left font-bold text-base py-2 ${activeTab === 'tracking' ? 'text-[#00357f]' : 'text-[#434653]'}`}
              >
                Tra Cứu Tiến Độ
              </button>
              <button
                onClick={() => { setActiveTab('team'); setMobileMenuOpen(false); }}
                className={`text-left font-bold text-base py-2 ${activeTab === 'team' ? 'text-[#00357f]' : 'text-[#434653]'}`}
              >
                Đội Ngũ Kỹ Thuật
              </button>
              <button
                onClick={() => { setActiveTab('profile'); setMobileMenuOpen(false); }}
                className={`text-left font-bold text-base py-2 ${activeTab === 'profile' ? 'text-[#00357f]' : 'text-[#434653]'}`}
              >
                Hồ Sơ & Lịch Sử
              </button>
              <div className="border-t border-[#c3c6d5]/20 pt-4 flex flex-col gap-3">
                <a 
                  href="tel:0834035859" 
                  className="text-[#00357f] font-semibold text-sm flex items-center gap-2 py-2"
                >
                  <Phone className="w-4 h-4 text-[#fd8b00]" /> Hotline: 0834 03 58 59
                </a>
                <button
                  onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }}
                  className="bg-gradient-to-r from-[#00357f] to-[#fd8b00] text-white text-center font-bold text-sm py-3 rounded-xl hover:shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4" /> Đăng nhập hệ thống quản trị
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-grow pt-24 pb-16 md:pb-16 pb-28">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: LANDING / HOME */}
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-10"
            >
              
              {/* Hero Banner Section */}
              <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-5">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 bg-[#00357f]/5 border border-[#00357f]/10 text-[#00357f] px-3 py-1 rounded-full text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fd8b00] animate-pulse"></span>
                    HỖ TRỢ 24/7 TẠI QUẢNG NGÃI
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#00357f] leading-[1.15]">
                    Ai cần A Five có <br />
                    <span className="text-[#fd8b00] font-extrabold relative">
                      Việc khó có A Five
                    </span>
                  </h1>
                  
                  <p className="text-lg text-[#434653] font-light max-w-xl leading-relaxed">
                    Hệ thống kỹ thuật viên điện nước, điện lạnh chuyên nghiệp. Minh bạch từ báo giá đến quy trình, cam kết bảo hành dài hạn cho mọi công trình tại Bình Sơn, Sơn Tịnh, TP. Quảng Ngãi.
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                    <button
                      onClick={() => { setActiveTab('booking'); }}
                      className="bg-[#00357f] text-white font-semibold text-sm px-8 py-4 rounded hover:bg-[#004aad] transition-colors shadow-lg shadow-[#00357f]/10 text-center"
                    >
                      Đặt Lịch Thợ Ngay
                    </button>
                    <button
                      onClick={() => { setActiveTab('tracking'); }}
                      className="border-2 border-[#00357f]/30 text-[#00357f] font-semibold text-sm px-8 py-3.5 rounded hover:bg-[#eeeef0] transition-all text-center"
                    >
                      Tra Cứu Tiến Độ
                    </button>
                  </div>

                  {/* Customer stats proof */}
                  <div className="flex items-center gap-4 pt-4 border-t border-[#c3c6d5]/20">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-[#eeeef0] overflow-hidden relative">
                        <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0hKJ5ZNJqmAic4V8awKOd-BnvEYq2qT6Yt7cBzC68_uKqVpXzwpMhlKhO5IaEHUWOcEF_vSFDBwO4h76YiZj93q8u7airFJ5lWWxiTsa5oJv2qJgnTImfS0OyjAF_kURU8BqJtk4_Lsl_ID1_vNaYXL5SjdpyTFo9POv4Ms_7Jk-GewjDIEJK-Zwnb25QwDrojI8MUIObxaKkgNzcA8m7DB_EUPSdcUFb3lLFtPF9fxtbk-ol8gGvC1K7K4IZJfiAFi2m8_iWOQ" alt="User 1" fill referrerPolicy="no-referrer" />
                      </div>
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-[#00357f] flex items-center justify-center text-white text-[10px] font-bold">
                        1K+
                      </div>
                    </div>
                    <p className="text-xs text-[#737784] font-medium">
                      <span className="text-[#00357f] font-bold">1,200+</span> Đánh giá 5 sao từ khách hàng địa phương
                    </p>
                  </div>
                </div>

                {/* Right side banner graphics */}
                <div className="lg:col-span-5 relative flex justify-center">
                  <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 w-full h-full"
                      >
                        <Image
                          src={HERO_SLIDES[currentSlide].src}
                          alt={HERO_SLIDES[currentSlide].alt}
                          fill
                          className="object-cover"
                          referrerPolicy="no-referrer"
                          priority
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Navigation Dots */}
                    <div className="absolute top-4 right-4 flex gap-1.5 z-10 bg-black/40 backdrop-blur-md px-3 py-2 rounded-full border border-white/10">
                      {HERO_SLIDES.map((_, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setCurrentSlide(index)}
                          className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            index === currentSlide ? 'bg-[#fd8b00] w-4' : 'bg-white/60 hover:bg-white'
                          }`}
                          aria-label={`Slide ${index + 1}`}
                        />
                      ))}
                    </div>
                    
                    {/* Badge widget overlay */}
                    <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-[#c3c6d5]/30 shadow-lg flex items-center justify-between z-10">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#737784]">Đang Phục Vụ</span>
                        <span className="font-bold text-[#00357f] text-sm">Khu vực TP. Quảng Ngãi</span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#005c2d]/10 flex items-center justify-center text-[#005c2d]">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Service Ecosystem Section */}
              <section className="bg-white py-10 border-y border-[#c3c6d5]/20">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
                    <div>
                      <span className="text-xs font-bold tracking-widest text-[#fd8b00] uppercase">Hệ sinh thái dịch vụ</span>
                      <h2 className="text-3xl font-bold text-[#00357f] mt-1">Giải pháp sửa chữa toàn diện</h2>
                    </div>
                    <button 
                      onClick={() => setActiveTab('booking')}
                      className="text-[#00357f] font-semibold text-sm hover:underline flex items-center gap-1 group"
                    >
                      Xem tất cả hạng mục <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                  {/* 3 Main Services Card Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Sửa chữa Điện */}
                    <div className="bg-[#f9f9fc] border border-[#c3c6d5]/30 rounded-xl overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between">
                      <div>
                        <div className="h-48 relative bg-slate-200">
                          <Image 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3SiKIiaOkSBzGzYcnuuCWw1avehVNqObPO6mDqnGNH2lFS0_DMkeR3z-mwqI4mG5YyRoyB1cmRgnYcvDqgQ6pIyl8yuR_CZcdfImB6tVbeLAI2al6GDj86duI-hEzpOsBz4pZQ6R15LUbDbeERKbkJ0RLbs48jfiZ5X6yS5jn8_oB7M1cAFo2jcl7Hs_iD2APsS3fjFG8XP4LEijK1VSP81_TnRS57ntIPO82O1_0YbX5czpyHeSCkTNqiCeQtEGa5YlK8rxyvQ" 
                            alt="Sửa điện" 
                            fill 
                            className="object-cover" 
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="p-6 space-y-4">
                          <div className="flex items-center gap-2 text-[#00357f] font-bold text-lg">
                            <span className="p-1.5 rounded bg-[#00357f]/5 text-[#00357f]">
                              <Flame className="w-5 h-5 text-[#fd8b00]" />
                            </span>
                            Sửa chữa điện
                          </div>
                          <ul className="space-y-2 text-sm text-[#434653]">
                            <li className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-[#005c2d] stroke-[3]" /> Xử lý chập cháy, mất điện
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-[#005c2d] stroke-[3]" /> Lắp đặt thiết bị, bóng đèn
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="p-6 border-t border-[#c3c6d5]/20 flex items-center justify-between bg-white/50">
                        <div>
                          <span className="text-xs text-[#737784]">Giá chỉ từ:</span>
                          <p className="font-bold text-[#00357f]">150k</p>
                        </div>
                        <button
                          onClick={() => {
                            setFormData(f => ({ ...f, category: 'elec', device: 'Hệ thống điện nhà' }));
                            setActiveTab('booking');
                          }}
                          className="bg-[#00357f] text-white text-xs font-bold px-4 py-2 rounded hover:bg-[#004aad] transition-colors"
                        >
                          Đặt thợ
                        </button>
                      </div>
                    </div>

                    {/* Sửa chữa Nước */}
                    <div className="bg-[#f9f9fc] border border-[#c3c6d5]/30 rounded-xl overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between">
                      <div>
                        <div className="h-48 relative bg-slate-200">
                          <Image 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFAKPOvjWKPgfbPuavKFROFQd_xXh5G5WU3VZUDTcqGx1qlH6J-lGYWPi-G7t54ro5Wal8MH4QBerKOQIaTL9Ro2xwW5318Tv1T6kDC54KsoM-8ew5g7flWf8qKeyeUF9RHi1HwfxOXM1mCmSNgmQNqUJziRVuyWqf1-3YFMsp66SKUWqQjuHoNNKvobTg3KHeKf7r9q4TGIXXVAlrqTR8_RqWNDblkwXKMZohToaOJPd4rw5MrMWOXneZJpKNia-XrTqSfryOtQ" 
                            alt="Sửa nước" 
                            fill 
                            className="object-cover" 
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="p-6 space-y-4">
                          <div className="flex items-center gap-2 text-[#00357f] font-bold text-lg">
                            <span className="p-1.5 rounded bg-[#00357f]/5 text-[#00357f]">
                              <Wrench className="w-5 h-5 text-[#00357f]" />
                            </span>
                            Sửa chữa nước
                          </div>
                          <ul className="space-y-2 text-sm text-[#434653]">
                            <li className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-[#005c2d] stroke-[3]" /> Dò tìm rò rỉ âm tường
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-[#005c2d] stroke-[3]" /> Thông nghẹt cống, bồn cầu
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="p-6 border-t border-[#c3c6d5]/20 flex items-center justify-between bg-white/50">
                        <div>
                          <span className="text-xs text-[#737784]">Giá chỉ từ:</span>
                          <p className="font-bold text-[#00357f]">100k</p>
                        </div>
                        <button
                          onClick={() => {
                            setFormData(f => ({ ...f, category: 'water', device: 'Đường ống nước' }));
                            setActiveTab('booking');
                          }}
                          className="bg-[#00357f] text-white text-xs font-bold px-4 py-2 rounded hover:bg-[#004aad] transition-colors"
                        >
                          Đặt thợ
                        </button>
                      </div>
                    </div>

                    {/* Thiết bị Gia đình */}
                    <div className="bg-[#f9f9fc] border border-[#c3c6d5]/30 rounded-xl overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between">
                      <div>
                        <div className="h-48 relative bg-slate-200">
                          <Image 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0rhuMAKjuA8rpHLyiNKpEilCdZwS7HWH7Dh_nD0HeBnnWek-kXXfHfw3AUiaogfrqJetxuOvA0vum6wUxmhKDDOu4ah2ejYSkuERefM-lqxcsWzURCkJCamcKL6uRzFvhc5d5LiEZo4z70VIRCJrfdcAVBAXj-atBaLKofuTtD4T47NKOWxABtT1UyToLWEiUstmHdJKm8BieM--tzUu1BJtkgz2lUbUo7EjjYsASCDOOzepvW-K5jMSOEoEew6dD72o6ZXPFKg" 
                            alt="Thiết bị" 
                            fill 
                            className="object-cover" 
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="p-6 space-y-4">
                          <div className="flex items-center gap-2 text-[#00357f] font-bold text-lg">
                            <span className="p-1.5 rounded bg-[#00357f]/5 text-[#00357f]">
                              <Sliders className="w-5 h-5 text-[#00357f]" />
                            </span>
                            Thiết bị gia đình
                          </div>
                          <ul className="space-y-2 text-sm text-[#434653]">
                            <li className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-[#005c2d] stroke-[3]" /> Bảo trì bình nóng lạnh, tủ lạnh
                            </li>
                            <li className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-[#005c2d] stroke-[3]" /> Sửa máy bơm, bếp từ, máy giặt
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="p-6 border-t border-[#c3c6d5]/20 flex items-center justify-between bg-white/50">
                        <div>
                          <span className="text-xs text-[#737784]">Giá chỉ từ:</span>
                          <p className="font-bold text-[#00357f]">200k</p>
                        </div>
                        <button
                          onClick={() => {
                            setFormData(f => ({ ...f, category: 'appliance', device: 'Bình nóng lạnh/Máy bơm nước' }));
                            setActiveTab('booking');
                          }}
                          className="bg-[#00357f] text-white text-xs font-bold px-4 py-2 rounded hover:bg-[#004aad] transition-colors"
                        >
                          Đặt thợ
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* Standard Operating Process Section */}
              <section className="max-w-7xl mx-auto px-6 py-5">
                <div className="text-center max-w-xl mx-auto mb-6">
                  <h2 className="text-3xl font-bold text-[#00357f]">Quy trình vận hành chuẩn</h2>
                  <p className="text-[#434653] font-light mt-2 text-sm">Trải nghiệm dịch vụ số hóa, theo sát từ khâu nhận đơn đến thanh toán tiện lợi.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-6 text-center">
                  {[
                    { id: 1, title: 'Gửi yêu cầu', desc: 'Zalo/Hotline hoặc Form', icon: ClipboardList },
                    { id: 2, title: 'Tiếp nhận', desc: 'Xác nhận trong 5\'', icon: Clock },
                    { id: 3, title: 'Phân công', desc: 'Thợ di chuyển ngay', icon: Compass },
                    { id: 4, title: 'Kiểm tra', desc: 'Khảo sát & báo giá', icon: Wrench },
                    { id: 5, title: 'Sửa chữa', desc: 'Thi công đúng chuẩn', icon: Sliders },
                    { id: 6, title: 'Bảo hành', desc: '6-24 tháng an tâm', icon: ShieldCheck }
                  ].map((step, idx) => (
                    <div key={idx} className="bg-white border border-[#c3c6d5]/30 p-5 rounded-xl hover:border-[#00357f] transition-all flex flex-col items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step.id === 6 ? 'bg-[#00357f] text-white' : 'bg-[#00357f]/5 text-[#00357f]'}`}>
                        <step.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[#00357f]">{step.title}</h4>
                        <p className="text-[10px] text-[#737784] font-medium mt-1">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Fixed Price List Section */}
              <section className="max-w-7xl mx-auto px-6 py-5">
                <div className="bg-[#00357f] rounded-2xl overflow-hidden shadow-xl border border-[#00357f]">
                  <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-[#00357f] to-[#004aad] border-b border-white/10">
                    <div>
                      <h3 className="text-2xl font-bold text-white">Bảng giá niêm yết</h3>
                      <p className="text-white/80 font-light text-sm mt-1">Rõ ràng, minh bạch, không phát sinh phụ phí ẩn</p>
                    </div>
                    <button 
                      onClick={() => setActiveTab('booking')}
                      className="bg-[#fd8b00] text-white text-xs font-bold px-5 py-3 rounded hover:bg-[#fd8b00]/90 transition-colors flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5" /> BÁO GIÁ NHANH
                    </button>
                  </div>

                  <div className="bg-white overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                      <thead>
                        <tr className="bg-[#f9f9fc] border-b border-[#c3c6d5]/30">
                          <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#737784]">Hạng mục dịch vụ</th>
                          <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#737784]">Chi tiết công việc</th>
                          <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#737784] text-right">Đơn giá dự kiến</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#c3c6d5]/20 text-sm">
                        {[
                          { service: 'Khảo sát & Tư vấn', work: 'Kiểm tra tận nơi bởi kỹ thuật viên', price: 'MIỄN PHÍ' },
                          { service: 'Sửa chập điện', work: 'Dò tìm điểm chập, thay thế dây dẫn cháy', price: 'Từ 250.000đ' },
                          { service: 'Lắp thiết bị điện', work: 'Lắp bóng đèn, ổ cắm, quạt trần...', price: 'Từ 50.000đ/vị trí' },
                          { service: 'Sửa vòi nước/Lavabo', work: 'Thay van, sửa rò rỉ, lắp thiết bị vệ sinh', price: 'Từ 100.000đ' },
                          { service: 'Sửa máy bơm nước', work: 'Xử lý không lên nước, cháy motor', price: 'Từ 200.000đ' }
                        ].map((row, idx) => (
                          <tr key={idx} className="hover:bg-[#f9f9fc]/50">
                            <td className="py-4 px-6 font-bold text-[#00357f]">{row.service}</td>
                            <td className="py-4 px-6 text-[#434653]">{row.work}</td>
                            <td className="py-4 px-6 text-right font-extrabold text-[#1a1c1e]">{row.price}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="p-4 bg-[#f3f3f6] text-center text-xs text-[#737784] italic">
                    * Giá trên chỉ là công thợ tham khảo. Phí vật tư sẽ được báo sau khi thợ khảo sát thực tế trực tiếp.
                  </div>
                </div>
              </section>

              {/* Service Operation Area Map section */}
              <section className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 relative">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-[#c3c6d5]/30">
                    <Image
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1yBu4URYcriPTcwPeqiOChGw_3WvgCgmiOxC762IOvxCptdJfJ7gQ3PZVbONagd3YzDtchoQAOmXZA7TxAsQZn7oZCtWACvCsparYwP6kfNn5DT_lMnl0OgohLjDI_Nkplrvo7xlwT7arFxvtzWm3eOh9xqJzM7XaFEY9ZUxcD8hxyCu6Ft4z0tE-xeMxvkdk2wfIy4MvVyH1QBtn1UK1YoIU5yWXMoemNAjOkrU4WzC3fG3mFkQDIW5uh_QZL9ZQ-gVehAtGQQ"
                      alt="A Five Map Coverage"
                      fill
                      className="object-cover animate-pulse-subtle"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 px-3 py-1.5 rounded-lg border border-[#c3c6d5]/30 flex items-center gap-1.5 text-xs font-bold text-[#00357f]">
                      <MapPin className="w-4 h-4 text-[#fd8b00]" />
                      Phục vụ toàn Quảng Ngãi
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <span className="text-xs font-bold uppercase text-[#fd8b00] tracking-widest">PHẠM VI HOẠT ĐỘNG</span>
                  <h2 className="text-3xl font-bold text-[#00357f]">Hệ thống có mặt tại:</h2>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: 'TP Quảng Ngãi', active: true },
                      { name: 'Bình Sơn', active: true },
                      { name: 'Sơn Tịnh', active: true },
                      { name: 'Tư Nghĩa', active: true }
                    ].map((area, idx) => (
                      <div key={idx} className="bg-white border border-[#c3c6d5]/30 p-4 rounded-xl flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#005c2d]"></span>
                        <span className="font-bold text-[#1a1c1e] text-sm">{area.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#00357f]/5 border border-[#00357f]/10 rounded-xl p-5 space-y-3">
                    <p className="text-[#434653] text-sm font-light">
                      &quot;Cam kết thời gian phản hồi nhanh nhất khu vực nhờ hệ thống điều phối thợ thông minh qua App nội bộ.&quot;
                    </p>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#00357f]">
                      <CheckCircle2 className="w-4 h-4 text-[#005c2d]" />
                      CAM KẾT ĐÚNG HẸN 99%
                    </div>
                  </div>
                </div>
              </section>

              {/* Core Values Section */}
              <section className="bg-[#00357f] text-white py-10">
                <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold">Giá trị cốt lõi của A Five</h2>
                    <div className="w-16 h-1 bg-[#fd8b00] mx-auto rounded-full"></div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                      { title: 'Chất lượng', desc: 'Thợ giỏi trên 10 năm kinh nghiệm, linh kiện chính hãng.', icon: ShieldCheck },
                      { title: 'Tốc độ', desc: 'Phản hồi ngay, có mặt sau 30 phút gọi điện thoại.', icon: Clock },
                      { title: 'Minh bạch', desc: 'Báo giá trước khi làm, hóa đơn chứng từ đầy đủ.', icon: Receipt },
                      { title: 'Bảo hành', desc: 'Uy tín tuyệt đối với chế độ hậu mãi dài hạn.', icon: Star }
                    ].map((val, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-all text-left space-y-4">
                        <div className="w-12 h-12 rounded-lg bg-[#fd8b00]/20 flex items-center justify-center text-[#fd8b00]">
                          <val.icon className="w-6 h-6" />
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-bold text-lg">{val.title}</h4>
                          <p className="text-white/70 text-xs font-light leading-relaxed">{val.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* TAB 2: BOOKING / REQUEST FORM */}
          {activeTab === 'booking' && (
            <motion.div
              key="booking"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-6"
            >
              <div className="mb-5">
                <h1 className="text-3xl md:text-4xl font-bold text-[#00357f]">Yêu cầu sửa chữa chuyên nghiệp</h1>
                <p className="text-[#434653] font-light mt-1 text-sm md:text-base">Vui lòng điền thông tin bên dưới, kỹ thuật viên của A Five sẽ liên hệ lại trong ít phút.</p>
              </div>

              {bookingSuccessId && (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mb-5 p-5 bg-[#005c2d]/10 border border-[#005c2d]/20 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#005c2d] text-white flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#005c2d]">Gửi Yêu Cầu Thành Công!</h4>
                      <p className="text-sm text-[#434653]">Mã yêu cầu của bạn là <strong className="text-[#00357f] font-mono">{bookingSuccessId}</strong>. Thợ sẽ liên hệ trong 5 phút.</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSearchQuery(bookingSuccessId);
                        setActiveTab('tracking');
                        setBookingSuccessId(null);
                      }}
                      className="bg-[#00357f] text-white text-xs font-bold px-4 py-2.5 rounded hover:bg-[#004aad]"
                    >
                      Theo Dõi Tiến Độ
                    </button>
                    <button
                      onClick={() => setBookingSuccessId(null)}
                      className="border border-[#c3c6d5] text-[#434653] text-xs font-bold px-4 py-2.5 rounded hover:bg-[#eeeef0]"
                    >
                      Đóng
                    </button>
                  </div>
                </motion.div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Booking Form Layout */}
                <div className="lg:col-span-8 bg-white border border-[#c3c6d5]/30 rounded-xl p-5 md:p-6 shadow-sm">
                  <h2 className="text-xl font-bold text-[#00357f] mb-4 flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-[#fd8b00]" /> Gửi yêu cầu sửa chữa
                  </h2>

                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Name input */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#434653] block">Họ và tên <span className="text-[#ba1a1a]">*</span></label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                          placeholder="Nhập họ tên của bạn"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#434653] block">Số điện thoại <span className="text-[#ba1a1a]">*</span></label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                          placeholder="0xxx xxx xxx"
                        />
                      </div>
                    </div>

                    {/* Address input */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#434653] block">Địa chỉ chi tiết <span className="text-[#ba1a1a]">*</span></label>
                      <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={e => setFormData({ ...formData, address: e.target.value })}
                        className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                        placeholder="Số nhà, tên đường, thôn, xã..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Region option */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#434653] block">Khu vực <span className="text-[#ba1a1a]">*</span></label>
                        <select
                          required
                          value={formData.region}
                          onChange={e => setFormData({ ...formData, region: e.target.value })}
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                        >
                          <option value="">Chọn khu vực của bạn</option>
                          <option value="binhson">Bình Sơn</option>
                          <option value="quangngai">TP. Quảng Ngãi</option>
                          <option value="sontinh">Sơn Tịnh</option>
                          <option value="tunghia">Tư Nghĩa</option>
                        </select>
                      </div>

                      {/* Service Type option */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#434653] block">Nhóm dịch vụ <span className="text-[#ba1a1a]">*</span></label>
                        <select
                          required
                          value={formData.category}
                          onChange={e => setFormData({ ...formData, category: e.target.value })}
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                        >
                          <option value="">Chọn nhóm sự cố chính</option>
                          <option value="elec">Hệ thống Điện</option>
                          <option value="water">Hệ thống Nước</option>
                          <option value="appliance">Thiết bị gia dụng (Tủ lạnh, Máy giặt, Bơm...)</option>
                          <option value="other">Các sự cố gia đình khác</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Fault device input */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#434653] block">Thiết bị gặp sự cố</label>
                        <input
                          type="text"
                          value={formData.device}
                          onChange={e => setFormData({ ...formData, device: e.target.value })}
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                          placeholder="Ví dụ: Máy giặt LG, Máy bơm nước Panasonic..."
                        />
                      </div>

                      {/* Schedule Time input */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#434653] block">Thời gian mong muốn sửa chữa</label>
                        <input
                          type="datetime-local"
                          value={formData.preferredTime}
                          onChange={e => setFormData({ ...formData, preferredTime: e.target.value })}
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                        />
                      </div>
                    </div>

                    {/* Description textarea */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#434653] block">Mô tả tình trạng sự cố</label>
                      <textarea
                        rows={3}
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                        className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                        placeholder="Mô tả chi tiết để kỹ thuật viên chuẩn bị sẵn linh kiện thay thế phù hợp..."
                      />
                    </div>

                    {/* Upload photo simulator */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#434653] block">Hình ảnh hoặc video thực tế (Khuyên dùng)</label>
                      <div 
                        onClick={() => {
                          const mockName = `IMG_${Math.floor(1000 + Math.random() * 9000)}.jpg`;
                          setFormData(f => ({ ...f, fileName: mockName }));
                        }}
                        className="border-2 border-dashed border-[#c3c6d5] hover:border-[#00357f] rounded-xl p-6 text-center bg-[#f9f9fc] hover:bg-[#eeeef0] transition-all cursor-pointer group"
                      >
                        <CloudUpload className="w-10 h-10 text-[#00357f] mx-auto mb-2 group-hover:scale-110 transition-transform" />
                        <p className="text-sm font-semibold text-[#1a1c1e]">
                          {formData.fileName ? (
                            <span className="text-[#005c2d]">Đã chọn: {formData.fileName}</span>
                          ) : (
                            <>Kéo thả hoặc <span className="text-[#00357f] underline">nhấn để tải ảnh lên</span></>
                          )}
                        </p>
                        <p className="text-[10px] text-[#737784] mt-1">Chấp nhận .jpg, .png, .mp4 (Tối đa 20MB)</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Preferred Technician option */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#434653] block">Kỹ thuật viên yêu thích</label>
                        <select
                          value={formData.preferredTech}
                          onChange={e => setFormData({ ...formData, preferredTech: e.target.value })}
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                        >
                          <option value="">Phân công tự động (Tối ưu nhất)</option>
                          {ALL_TECHNICIANS.map(tech => (
                            <option key={tech.name} value={tech.name}>
                              {tech.name} - {tech.role} ({tech.rating}★)
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Additional notes input */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#434653] block">Ghi chú thêm</label>
                        <input
                          type="text"
                          value={formData.notes}
                          onChange={e => setFormData({ ...formData, notes: e.target.value })}
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                          placeholder="Yêu cầu đặc biệt (ví dụ: mang theo thang cao, sửa buổi tối...)"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#00357f] text-white font-bold text-sm py-4 rounded hover:bg-[#004aad] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>Đang Đăng Ký Lịch...</>
                      ) : (
                        <>
                          GỬI YÊU CẦU – A FIVE LIÊN HỆ NGAY <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>

                  </form>
                </div>

                {/* Sidebar widgets */}
                <div className="lg:col-span-4 space-y-4">
                  
                  {/* Quick Emergency Call widget */}
                  <div className="bg-[#00357f] text-white p-5 rounded-xl relative overflow-hidden shadow-md">
                    <div className="relative z-10 space-y-4">
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#fd8b00]">Cần hỗ trợ gấp?</span>
                      <h3 className="text-xl font-bold">Hotline 24/7</h3>
                      <a href="tel:0834035859" className="text-2xl font-bold block hover:underline text-white">0834 03 58 59</a>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#005c2d] animate-ping"></span>
                        <span className="text-xs text-white/90">Đội ngũ thợ trực chiến sẵn sàng xuất phát</span>
                      </div>
                    </div>
                    {/* Background icon */}
                    <div className="absolute -right-8 -bottom-8 opacity-10">
                      <Headphones className="w-44 h-44 text-white" />
                    </div>
                  </div>

                  {/* Commitment list */}
                  <div className="bg-white border border-[#c3c6d5]/30 p-5 rounded-xl space-y-4 shadow-sm">
                    <h3 className="font-bold text-[#00357f] border-b border-[#c3c6d5]/20 pb-2">Cam kết dịch vụ</h3>
                    
                    <div className="space-y-4">
                      {[
                        { title: 'Phản hồi siêu tốc', desc: 'Có mặt trong vòng 30-60 phút sau khi xác nhận tại Bình Sơn.', icon: Clock },
                        { title: 'Chất lượng đảm bảo', desc: 'Kỹ thuật viên lành nghề, có chứng chỉ hành nghề và được xác minh lý lịch.', icon: ShieldCheck },
                        { title: 'Minh bạch chi phí', desc: 'Báo giá chi tiết trước khi sửa, không phụ thu vô lý.', icon: CreditCard }
                      ].map((item, idx) => (
                        <div key={idx} className="flex gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#00357f]/5 text-[#00357f] flex items-center justify-center flex-shrink-0">
                            <item.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-bold text-xs text-[#1a1c1e]">{item.title}</h4>
                            <p className="text-[11px] text-[#737784] font-medium leading-relaxed mt-0.5">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Representative Tech Card */}
                  <div className="bg-white border border-[#c3c6d5]/30 rounded-xl overflow-hidden shadow-sm">
                    <div className="h-44 relative bg-slate-200">
                      <Image
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG7LpqJBfym2XJSbnu9HFflosa40a2Vq9jh8pwjaKgUDTY7xP1KixqA-ZzKZCCQTzM7wETosUJmegaQQAw9b5TOUMTdd4pqVPc_kH-eer9MGFQd7giR1_tsV_lKwuGRFwGnJVU0ylJK_CJXODrxC2tZt8rjdJ8mjLhlHM6QIQoRnhGhWO2l1iNn_Yg0JtuRSFKKXlJcYj-NtR3U-w0XcPfCv0ScZ1xf7S4tFhYOrxwSEKAgWrKMn__y1xc_UYBNjF9Y-EavYjv9A"
                        alt="Kỹ thuật viên tiêu biểu"
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-base text-[#1a1c1e]">Phạm Minh Quân</h4>
                          <p className="text-[11px] text-[#737784]">Kỹ thuật viên Điện nước tiêu biểu</p>
                        </div>
                        <span className="bg-[#005c2d]/10 text-[#005c2d] px-2.5 py-0.5 rounded-full text-[10px] font-bold">Đã xác minh</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="flex text-[#fd8b00]">
                          {[1, 2, 3, 4, 5].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs text-[#737784] font-medium">(128 đánh giá)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsWritingReview(false);
                          setReviewSuccess(false);
                          setSelectedReviewsTech({
                            ...REPRESENTATIVE_TECHNICIAN,
                            reviews: REPRESENTATIVE_TECHNICIAN.reviews + (customReviews[REPRESENTATIVE_TECHNICIAN.name]?.length || 0),
                            detailedReviews: [
                              ...(customReviews[REPRESENTATIVE_TECHNICIAN.name] || []),
                              ...REPRESENTATIVE_TECHNICIAN.detailedReviews
                            ]
                          });
                        }}
                        className="w-full mt-2 border border-[#c3c6d5] hover:bg-[#f9f9fc] hover:border-[#00357f] hover:text-[#00357f] text-[#434653] text-xs font-bold py-2.5 px-4 rounded text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
                      >
                        <Star className="w-3.5 h-3.5 text-[#fd8b00] fill-current" /> Xem đánh giá chi tiết
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: REPAIR TRACKING */}
          {activeTab === 'tracking' && (
            <motion.div
              key="tracking"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-6"
            >
              
              {/* Tracker Hero Search bar */}
              <section className="bg-white border border-[#c3c6d5]/30 rounded-2xl p-5 md:p-6 text-center space-y-4 max-w-3xl mx-auto shadow-sm">
                <h1 className="text-2xl md:text-3xl font-bold text-[#00357f]">Tra Cứu Tiến Độ Sửa Chữa</h1>
                <p className="text-sm text-[#434653] font-light max-w-lg mx-auto">Nhập số điện thoại đăng ký hoặc Mã yêu cầu (ví dụ: <strong className="font-mono text-[#00357f]">AF-2026-000125</strong>) để theo dõi trực tiếp tiến trình xử lý.</p>
                
                <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    required
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="flex-grow bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-3 px-4 text-sm focus:outline-none focus:border-[#00357f] font-mono font-bold"
                    placeholder="Mã yêu cầu (AF-2026-xxxxxx) hoặc SĐT"
                  />
                  <button
                    type="submit"
                    className="bg-[#fd8b00] text-white font-bold text-sm px-6 py-3 rounded hover:bg-[#fd8b00]/90 transition-colors"
                  >
                    Tìm kiếm
                  </button>
                </form>

                {searchError && (
                  <p className="text-xs text-[#ba1a1a] font-semibold mt-2">{searchError}</p>
                )}
              </section>

              {/* Dynamic Search Results Container */}
              {trackedRequest ? (
                <div className="mt-6 space-y-5">
                  
                  {/* Result Header Banner */}
                  <div className="bg-white border border-[#c3c6d5]/30 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
                    <div>
                      <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-widest">MÃ YÊU CẦU</span>
                      <h2 className="text-2xl font-bold text-[#00357f]">{trackedRequest.id}</h2>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      {/* Interactive Step Simulator */}
                      <button 
                        onClick={() => advanceStep(trackedRequest.id)}
                        className="bg-[#eeeef0] hover:bg-[#c3c6d5]/40 text-[#00357f] px-3.5 py-2 rounded text-xs font-bold flex items-center gap-1 transition-colors"
                        title="Nhấn để giả lập cập nhật tiến trình"
                      >
                        <Sliders className="w-3.5 h-3.5" /> Giả lập cập nhật bước tiếp theo
                      </button>

                      <span className="bg-[#005c2d]/10 text-[#005c2d] px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> {statusNames[trackedRequest.status - 1]}
                      </span>
                    </div>
                  </div>

                  {/* High-fidelity Visual Progress Card */}
                  <div className="bg-white border border-[#c3c6d5]/30 p-5 md:p-6 rounded-2xl shadow-sm space-y-4">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-widest block">Trạng thái tổng quan</span>
                        <h3 className="text-lg md:text-xl font-bold text-[#00357f] mt-1 flex items-center gap-2">
                          Đã hoàn thành {trackedRequest.status}/10 giai đoạn ({Math.round((trackedRequest.status / 10) * 100)}%)
                        </h3>
                      </div>
                      <div className="bg-[#fd8b00]/10 text-[#fd8b00] px-3.5 py-1.5 rounded-lg text-xs font-bold">
                        Còn lại {10 - trackedRequest.status} bước tiếp theo
                      </div>
                    </div>

                    {/* Progress Bar with elegant animation */}
                    <div className="relative w-full h-4 bg-[#eeeef0] rounded-full overflow-hidden shadow-inner">
                      <motion.div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#00357f] to-[#fd8b00]"
                        initial={{ width: 0 }}
                        animate={{ width: `${(trackedRequest.status / 10) * 100}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                      
                      {/* Sub-ticks inside the progress bar */}
                      <div className="absolute inset-0 flex justify-between pointer-events-none px-1">
                        {Array.from({ length: 9 }).map((_, i) => (
                          <div key={i} className="w-0.5 h-full bg-white/20" />
                        ))}
                      </div>
                    </div>

                    {/* Next action checklist info */}
                    <div className="bg-[#f9f9fc] border border-[#c3c6d5]/20 p-4 rounded-xl space-y-2.5">
                      <h4 className="text-xs font-extrabold text-[#00357f] uppercase tracking-wide flex items-center gap-1.5">
                        <ClipboardList className="w-3.5 h-3.5 text-[#fd8b00]" /> Các bước tiếp theo cần hoàn thiện:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
                        {statusNames.map((name, index) => {
                          const stepNum = index + 1;
                          const isCompleted = stepNum < trackedRequest.status;
                          const isActive = stepNum === trackedRequest.status;
                          
                          if (stepNum < trackedRequest.status) return null; // hide already completed in checklist to keep focus on upcoming ones

                          return (
                            <div 
                              key={index} 
                              className={`flex items-center gap-2.5 p-2.5 rounded-lg border transition-all ${
                                isActive 
                                  ? 'bg-[#00357f]/5 border-[#00357f]/20 font-bold text-[#00357f]' 
                                  : 'bg-white border-[#c3c6d5]/10 text-[#737784] font-medium'
                              }`}
                            >
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                                isActive 
                                  ? 'bg-[#fd8b00] text-white ring-2 ring-[#fd8b00]/20' 
                                  : 'bg-[#eeeef0] text-[#737784]'
                              }`}>
                                {stepNum}
                              </div>
                              <span className="truncate">{name}</span>
                              {isActive && (
                                <span className="ml-auto text-[9px] bg-[#fd8b00] text-white px-1.5 py-0.5 rounded-full animate-pulse shrink-0">
                                  Hiện tại
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* 10-Stage Horizonal Stepper */}
                  <div className="bg-white border border-[#c3c6d5]/30 rounded-2xl p-5 lg:p-6 overflow-x-auto shadow-sm">
                    <h3 className="text-xs font-bold text-[#737784] uppercase tracking-wider mb-5">Tiến độ thực hiện (10 GIAI ĐOẠN)</h3>
                    
                    <div className="relative flex items-center justify-between min-w-[1000px] py-4">
                      
                      {/* Gray track background */}
                      <div className="absolute h-1 bg-[#eeeef0] left-4 right-4 top-1/2 -translate-y-1/2"></div>
                      
                      {/* Active track path */}
                      <div 
                        className="absolute h-1 bg-[#00357f] left-4 top-1/2 -translate-y-1/2 transition-all duration-500"
                        style={{ width: `${((trackedRequest.status - 1) / 9) * 100}%` }}
                      ></div>

                      {/* Ten circle steps */}
                      {statusNames.map((name, index) => {
                        const stepNum = index + 1;
                        const isCompleted = stepNum < trackedRequest.status;
                        const isActive = stepNum === trackedRequest.status;
                        
                        return (
                          <div key={index} className="relative z-10 flex flex-col items-center gap-2 group">
                            <div 
                              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                                isCompleted 
                                  ? 'bg-[#00357f] text-white' 
                                  : isActive 
                                    ? 'bg-[#00357f] text-white ring-4 ring-[#a9c1ff]/50 animate-pulse scale-110' 
                                    : 'bg-white text-[#737784] border-2 border-[#c3c6d5]'
                              }`}
                            >
                              {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : stepNum}
                            </div>
                            <span 
                              className={`text-[10px] whitespace-nowrap font-bold transition-colors ${
                                isActive ? 'text-[#00357f] font-extrabold scale-105' : 'text-[#737784]'
                              }`}
                            >
                              {name}
                            </span>
                          </div>
                        );
                      })}

                    </div>
                  </div>

                  {/* Bento details info columns */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                    
                    {/* Left Column blocks */}
                    <div className="lg:col-span-8 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Order info details */}
                        <div className="bg-white border border-[#c3c6d5]/30 p-5 rounded-2xl shadow-sm space-y-3">
                          <h4 className="text-sm font-bold text-[#00357f] border-b border-[#c3c6d5]/20 pb-2 flex items-center gap-2">
                            <ClipboardList className="w-4 h-4 text-[#fd8b00]" /> Thông tin yêu cầu
                          </h4>

                          <div className="space-y-3 text-xs md:text-sm">
                            <div className="flex justify-between border-b border-[#c3c6d5]/10 pb-1.5">
                              <span className="text-[#737784]">Tên khách hàng:</span>
                              <span className="font-bold text-[#1a1c1e]">{trackedRequest.name}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#c3c6d5]/10 pb-1.5">
                              <span className="text-[#737784]">Số điện thoại:</span>
                              <span className="font-bold text-[#1a1c1e]">{trackedRequest.phone}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#c3c6d5]/10 pb-1.5">
                              <span className="text-[#737784]">Ngày yêu cầu:</span>
                              <span className="font-bold text-[#1a1c1e]">{trackedRequest.createdAt}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#c3c6d5]/10 pb-1.5">
                              <span className="text-[#737784]">Lịch sửa chữa:</span>
                              <span className="font-bold text-[#00357f]">{trackedRequest.preferredTime.replace('T', ' ')}</span>
                            </div>
                            <div className="flex flex-col gap-1.5 border-b border-[#c3c6d5]/10 pb-2">
                              <span className="text-[#737784]">Địa chỉ sửa chữa:</span>
                              <span className="font-bold text-[#1a1c1e] leading-tight">{trackedRequest.address}</span>
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <span className="text-[#737784]">Mô tả sự cố:</span>
                              <p className="bg-[#ba1a1a]/5 text-[#ba1a1a] px-3 py-2 rounded font-medium text-xs">
                                {trackedRequest.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Cost & Materials Block */}
                        <div className="bg-white border border-[#c3c6d5]/30 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                          <div>
                            <h4 className="text-sm font-bold text-[#00357f] border-b border-[#c3c6d5]/20 pb-2 flex items-center gap-2">
                              <Receipt className="w-4 h-4 text-[#fd8b00]" /> Vật tư &amp; Chi phí
                            </h4>

                            <ul className="space-y-2 mt-4 text-xs">
                              {trackedRequest.materials.map((item, i) => (
                                <li key={i} className="flex justify-between border-b border-[#c3c6d5]/10 pb-1.5">
                                  <span className="text-[#434653] font-medium">{item.name}</span>
                                  <span className="font-bold text-[#1a1c1e]">{item.cost.toLocaleString('vi-VN')}đ</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-4 border-t border-[#00357f]/20 mt-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <span className="text-[10px] text-[#737784] uppercase font-bold">Tổng chi phí dự kiến</span>
                                <p className="text-xl font-black text-[#00357f]">
                                  {trackedRequest.materials.reduce((acc, curr) => acc + curr.cost, 0).toLocaleString('vi-VN')}đ
                                </p>
                              </div>
                              <span className="bg-[#fd8b00]/10 text-[#fd8b00] px-3 py-1 rounded text-xs font-bold">
                                Chờ nghiệm thu
                              </span>
                            </div>
                            <p className="text-[10px] text-[#737784] italic mt-2">* Chi phí thực tế có thể thay đổi tùy thuộc vào biên bản khảo sát trực tiếp.</p>
                          </div>
                        </div>

                      </div>

                      {/* Warranty commitment info stripe */}
                      <div className="bg-[#00357f]/5 border border-[#00357f]/20 p-5 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#00357f] text-white flex items-center justify-center flex-shrink-0 shadow-md">
                          <ShieldCheck className="w-6 h-6 text-[#fd8b00]" />
                        </div>
                        <div className="space-y-1 text-center sm:text-left flex-grow">
                          <h4 className="font-bold text-[#00357f] text-sm">Cam kết bảo hành lâu dài</h4>
                          <p className="text-xs text-[#434653] leading-relaxed">
                            Toàn bộ linh kiện và chất lượng thi công được bảo hành chính hãng từ <strong>06 - 12 tháng</strong>. Cam kết hỗ trợ kỹ thuật nhanh chóng hoàn toàn miễn phí nếu gặp lại sự cố.
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* Right column sidebar */}
                    <div className="lg:col-span-4 space-y-4">
                      
                      {/* Tech in charge Card */}
                      <div className="bg-white border border-[#c3c6d5]/30 p-5 rounded-2xl shadow-sm space-y-3">
                        <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-wider block">Kỹ thuật viên phụ trách</span>
                        
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#00357f] relative">
                            <Image
                              src={trackedRequest.technician.image}
                              alt={trackedRequest.technician.name}
                              fill
                              className="object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div>
                            <h5 className="font-bold text-base text-[#1a1c1e]">{trackedRequest.technician.name}</h5>
                            <p className="text-xs text-[#737784] font-medium">{trackedRequest.technician.role}</p>
                            <div className="flex items-center text-[#fd8b00] gap-0.5 mt-1">
                              <Star className="w-3.5 h-3.5 fill-current" />
                              <span className="text-xs font-bold text-[#1a1c1e]">{trackedRequest.technician.rating}</span>
                              <span className="text-[10px] text-[#737784] font-normal">({trackedRequest.technician.reviews} đánh giá)</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <a 
                            href="tel:0834035859" 
                            className="bg-[#00357f] text-white text-xs font-bold py-3 px-4 rounded hover:bg-[#004aad] text-center flex items-center justify-center gap-1.5"
                          >
                            <Phone className="w-3.5 h-3.5" /> Gọi điện thoại
                          </a>
                          <button 
                            onClick={() => alert(`Kết nối nhắn tin tới kỹ thuật viên ${trackedRequest.technician.name}`)}
                            className="border border-[#c3c6d5] hover:bg-[#f9f9fc] text-[#434653] text-xs font-bold py-3 px-4 rounded text-center flex items-center justify-center gap-1.5"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-[#00357f]" /> Nhắn tin zalo
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setIsWritingReview(false);
                            setReviewSuccess(false);
                            setSelectedReviewsTech({
                              name: trackedRequest.technician.name,
                              role: trackedRequest.technician.role,
                              rating: trackedRequest.technician.rating,
                              reviews: trackedRequest.technician.reviews + (customReviews[trackedRequest.technician.name]?.length || 0),
                              image: trackedRequest.technician.image,
                              detailedReviews: [
                                ...(customReviews[trackedRequest.technician.name] || []),
                                ...getDetailedReviews(trackedRequest.technician.name, trackedRequest.technician.detailedReviews)
                              ]
                            });
                          }}
                          className="w-full mt-2 border border-[#c3c6d5] hover:bg-[#f9f9fc] hover:border-[#00357f] hover:text-[#00357f] text-[#434653] text-xs font-bold py-2.5 px-4 rounded text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
                        >
                          <Star className="w-3.5 h-3.5 text-[#fd8b00] fill-current" /> Xem đánh giá chi tiết
                        </button>
                      </div>

                      {/* Map Location of moving thợ */}
                      <div className="bg-white border border-[#c3c6d5]/30 rounded-2xl overflow-hidden shadow-sm">
                        <div className="h-44 relative bg-slate-200">
                          <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-SkXId308jpTo2GNoPJEcKRbwaQ2yDM3ilPZTxFNjZvxsggRxk9xNvldrFv8r_eBmhfbePhBZPEACuBvJpJ8CnoO2e9AC_0vlxEz6Nrv1VNc5_lBdCbGqSPSk79kXpxWrzdd2bEbW71Go71V3jXWl4WEUCZYLg8iZ4Stl26xIb2wxOmFQ1mHAgDDU14otBDmwXEsineV7B5LPWDoph-2H5j7Frss4T3UGWBuwjTchqBdWnnu9H_9WmPclr0H725ytNd4JXU52vA"
                            alt="Moving Technician Map"
                            fill
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="p-4 space-y-3">
                          <div className="space-y-1">
                            <h4 className="text-xs font-extrabold text-[#00357f]">VỊ TRÍ HIỆN TẠI</h4>
                            <p className="text-[11px] text-[#737784]">Kỹ thuật viên của bạn đang di chuyển đến vị trí đã hẹn.</p>
                          </div>
                          
                          <button
                            onClick={() => {
                              setIsRouteModalOpen(true);
                              setRouteProgress(30); // reset to a nice mid-progress value
                            }}
                            className="w-full bg-[#00357f] hover:bg-[#004aad] text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm"
                          >
                            <Map className="w-3.5 h-3.5" /> Xem lộ trình trực tuyến
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>

                </div>
              ) : (
                <div className="mt-8 text-center py-12 text-[#737784] bg-white border border-[#c3c6d5]/30 rounded-2xl max-w-3xl mx-auto space-y-2">
                  <HelpCircle className="w-12 h-12 text-[#737784]/60 mx-auto" />
                  <p className="font-semibold text-sm">Vui lòng nhập Mã yêu cầu hợp lệ để xem thông tin chi tiết.</p>
                  <p className="text-xs font-light">Thợ của chúng tôi sẽ liên hệ với bạn trong vòng 5 phút sau khi nhận yêu cầu.</p>
                </div>
              )}

            </motion.div>
          )}

          {/* TAB 5: TECHNICIAN TEAM */}
          {activeTab === 'team' && (
            <motion.div
              key="team"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-6 space-y-8"
            >
              {/* Header Title Section */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#c3c6d5]/20 pb-6">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-[#00357f] tracking-tight">
                    Đội ngũ kỹ thuật chuyên nghiệp
                  </h1>
                  <p className="text-[#434653] font-light mt-1 text-sm md:text-base">
                    Gặp gỡ những người thợ tận tâm, lành nghề và đầy nhiệt huyết của A Five tại Quảng Ngãi.
                  </p>
                </div>

                {/* Team stats summary badges */}
                <div className="flex flex-wrap gap-3">
                  <div className="bg-white border border-[#c3c6d5]/30 rounded-xl px-4 py-2.5 shadow-sm text-center flex items-center gap-2">
                    <User className="w-4 h-4 text-[#00357f]" />
                    <div className="text-left">
                      <p className="text-[10px] text-[#737784] font-bold uppercase leading-none">Chuyên Gia</p>
                      <p className="text-sm font-black text-[#1a1c1e] mt-0.5">4 Nhân Sự</p>
                    </div>
                  </div>
                  <div className="bg-white border border-[#c3c6d5]/30 rounded-xl px-4 py-2.5 shadow-sm text-center flex items-center gap-2">
                    <Star className="w-4 h-4 text-[#fd8b00] fill-current" />
                    <div className="text-left">
                      <p className="text-[10px] text-[#737784] font-bold uppercase leading-none">Đánh Giá TB</p>
                      <p className="text-sm font-black text-[#1a1c1e] mt-0.5">4.9 / 5.0</p>
                    </div>
                  </div>
                  <div className="bg-white border border-[#c3c6d5]/30 rounded-xl px-4 py-2.5 shadow-sm text-center flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#005c2d]" />
                    <div className="text-left">
                      <p className="text-[10px] text-[#737784] font-bold uppercase leading-none">Cam Kết</p>
                      <p className="text-sm font-black text-[#1a1c1e] mt-0.5">Thợ Đạt Chuẩn</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Filters & Search Row */}
              <div className="bg-white border border-[#c3c6d5]/30 rounded-2xl p-4 md:p-6 shadow-sm space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  
                  {/* Search bar */}
                  <div className="md:col-span-5 relative">
                    <input
                      type="text"
                      placeholder="Tìm kiếm thợ, kỹ năng, khu vực (Bình Sơn, Sơn Tịnh...)..."
                      value={teamSearch}
                      onChange={(e) => setTeamSearch(e.target.value)}
                      className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                    />
                    <div className="absolute left-3.5 top-3.5 text-[#737784]">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    {teamSearch && (
                      <button
                        onClick={() => setTeamSearch('')}
                        className="absolute right-3 top-3 text-xs font-bold text-[#737784] hover:text-[#00357f] bg-gray-200 hover:bg-gray-300 rounded-full w-5 h-5 flex items-center justify-center transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  {/* Specialty dropdown filter */}
                  <div className="md:col-span-4 flex items-center gap-2">
                    <span className="text-xs font-bold text-[#434653] shrink-0 hidden lg:inline">Chuyên môn:</span>
                    <select
                      value={teamFilter}
                      onChange={(e) => setTeamFilter(e.target.value as any)}
                      className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                    >
                      <option value="all">Tất cả lĩnh vực</option>
                      <option value="elec">Điện dân dụng</option>
                      <option value="water">Điện nước / Vệ sinh</option>
                      <option value="appliance">Điện lạnh / Gia dụng & Bếp</option>
                    </select>
                  </div>

                  {/* Sorter */}
                  <div className="md:col-span-3 flex items-center gap-2">
                    <span className="text-xs font-bold text-[#434653] shrink-0 hidden lg:inline">Sắp xếp:</span>
                    <select
                      value={teamSort}
                      onChange={(e) => setTeamSort(e.target.value as any)}
                      className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-[#00357f] transition-all"
                    >
                      <option value="rating">Đánh giá cao nhất</option>
                      <option value="experience">Nhiều năm kinh nghiệm</option>
                    </select>
                  </div>

                </div>

                {/* Filter tags shortcuts */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#c3c6d5]/10 text-xs">
                  <span className="text-[#737784] font-medium">Gợi ý nhanh:</span>
                  <button
                    onClick={() => { setTeamFilter('all'); setTeamSearch(''); }}
                    className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                      teamFilter === 'all' && !teamSearch
                        ? 'bg-[#00357f] text-white'
                        : 'bg-[#f3f3f6] text-[#434653] hover:bg-[#eeeef0]'
                    }`}
                  >
                    Tất cả
                  </button>
                  <button
                    onClick={() => { setTeamFilter('elec'); setTeamSearch(''); }}
                    className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                      teamFilter === 'elec'
                        ? 'bg-[#00357f] text-white'
                        : 'bg-[#f3f3f6] text-[#434653] hover:bg-[#eeeef0]'
                    }`}
                  >
                    Sửa điện chập
                  </button>
                  <button
                    onClick={() => { setTeamFilter('water'); setTeamSearch(''); }}
                    className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                      teamFilter === 'water'
                        ? 'bg-[#00357f] text-white'
                        : 'bg-[#f3f3f6] text-[#434653] hover:bg-[#eeeef0]'
                    }`}
                  >
                    Rò rỉ nước âm tường
                  </button>
                  <button
                    onClick={() => { setTeamFilter('appliance'); setTeamSearch('bếp'); }}
                    className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                      teamFilter === 'appliance' && teamSearch === 'bếp'
                        ? 'bg-[#00357f] text-white'
                        : 'bg-[#f3f3f6] text-[#434653] hover:bg-[#eeeef0]'
                    }`}
                  >
                    Sửa Bếp Từ / Bếp điện
                  </button>
                  <button
                    onClick={() => { setTeamFilter('all'); setTeamSearch('Bình Sơn'); }}
                    className={`px-3 py-1.5 rounded-full font-bold transition-all ${
                      teamSearch === 'Bình Sơn'
                        ? 'bg-[#00357f] text-white'
                        : 'bg-[#f3f3f6] text-[#434653] hover:bg-[#eeeef0]'
                    }`}
                  >
                    Khu vực Bình Sơn
                  </button>
                </div>
              </div>

              {/* Technician Cards Grid */}
              {(() => {
                const filteredTechs = ALL_TECHNICIANS.filter(tech => {
                  const matchCategory = teamFilter === 'all' || tech.category === teamFilter;
                  const matchSearch = tech.name.toLowerCase().includes(teamSearch.toLowerCase()) || 
                                      tech.role.toLowerCase().includes(teamSearch.toLowerCase()) ||
                                      tech.specialtyTags.some(tag => tag.toLowerCase().includes(teamSearch.toLowerCase())) ||
                                      tech.areas.some(area => area.toLowerCase().includes(teamSearch.toLowerCase()));
                  return matchCategory && matchSearch;
                }).sort((a, b) => {
                  if (teamSort === 'rating') {
                    return b.rating - a.rating;
                  } else {
                    const expA = parseInt(a.experience) || 0;
                    const expB = parseInt(b.experience) || 0;
                    return expB - expA;
                  }
                });

                if (filteredTechs.length === 0) {
                  return (
                    <div className="bg-white border border-[#c3c6d5]/30 rounded-2xl p-12 text-center max-w-xl mx-auto space-y-4">
                      <div className="w-16 h-16 bg-[#eeeef0] rounded-full flex items-center justify-center mx-auto text-[#737784]">
                        <User className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-[#1a1c1e]">Không tìm thấy kỹ thuật viên phù hợp</h3>
                        <p className="text-sm text-[#737784] mt-1">
                          Vui lòng thử thay đổi từ khóa tìm kiếm hoặc chọn bộ lọc lĩnh vực khác.
                        </p>
                      </div>
                      <button
                        onClick={() => { setTeamFilter('all'); setTeamSearch(''); }}
                        className="bg-[#00357f] text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-[#004aad]"
                      >
                        Đặt lại bộ lọc
                      </button>
                    </div>
                  );
                }

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredTechs.map((tech) => (
                      <motion.div
                        key={tech.name}
                        layout
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        className="bg-white border border-[#c3c6d5]/30 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-6 relative"
                      >
                        {/* Avatar & Online status */}
                        <div className="flex flex-col items-center shrink-0">
                          <div className="w-24 h-24 rounded-full border-2 border-[#00357f] relative overflow-hidden bg-gray-100">
                            <Image
                              src={tech.image}
                              alt={tech.name}
                              fill
                              sizes="96px"
                              className="object-cover"
                              referrerPolicy="no-referrer"
                            />
                            
                            {/* Pulse status indicator badge */}
                            <span className="absolute bottom-1 right-1 flex h-4 w-4">
                              {tech.status === 'online' ? (
                                <>
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#005c2d] opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-4 w-4 bg-[#005c2d] border-2 border-white"></span>
                                </>
                              ) : tech.status === 'busy' ? (
                                <span className="relative inline-flex rounded-full h-4 w-4 bg-[#00357f] border-2 border-white"></span>
                              ) : (
                                <span className="relative inline-flex rounded-full h-4 w-4 bg-[#fd8b00] border-2 border-white"></span>
                              )}
                            </span>
                          </div>

                          {/* Human status description text */}
                          <p className="text-[10px] font-bold mt-2 flex items-center gap-1">
                            {tech.status === 'online' ? (
                              <span className="text-[#005c2d]">● Sẵn sàng phục vụ</span>
                            ) : tech.status === 'busy' ? (
                              <span className="text-[#00357f]">● Đang bận sửa chữa</span>
                            ) : (
                              <span className="text-[#fd8b00]">● Đang di chuyển</span>
                            )}
                          </p>
                        </div>

                        {/* Content details */}
                        <div className="flex-grow flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-extrabold text-lg text-[#1a1c1e]">{tech.name}</h3>
                              <span className="text-[10px] bg-[#00357f]/10 text-[#00357f] font-extrabold px-2 py-0.5 rounded-full">
                                {tech.experience} EXP
                              </span>
                            </div>
                            
                            <p className="text-xs font-semibold text-[#00357f]">{tech.role}</p>

                            {/* Ratings & Reviews */}
                            <div className="flex items-center text-[#fd8b00] gap-0.5 text-xs">
                              <Star className="w-4 h-4 fill-current" />
                              <span className="font-black text-[#1a1c1e]">{tech.rating.toFixed(1)}</span>
                              <span className="text-[#737784] font-normal">
                                ({tech.reviews + (customReviews[tech.name]?.length || 0)} đánh giá)
                              </span>
                            </div>

                            {/* Bio details */}
                            <p className="text-xs text-[#434653] font-light leading-relaxed">
                              &ldquo;{tech.bio}&rdquo;
                            </p>

                            {/* Areas and stats */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] pt-1 border-t border-[#c3c6d5]/10 text-[#434653]">
                              <div className="flex items-center gap-1.5 font-medium">
                                <Briefcase className="w-3.5 h-3.5 text-[#00357f] shrink-0" />
                                <span>Kinh nghiệm: <strong className="text-[#1a1c1e]">{tech.experience}</strong></span>
                              </div>
                              <div className="flex items-center gap-1.5 font-medium">
                                <MapPin className="w-3.5 h-3.5 text-[#fd8b00] shrink-0" />
                                <span className="truncate">Khu vực: <strong className="text-[#1a1c1e]">{tech.areas.join(', ')}</strong></span>
                              </div>
                            </div>

                            {/* Specialty tags block */}
                            <div className="flex flex-wrap gap-1 pt-1">
                              {tech.specialtyTags.map(tag => (
                                <span key={tag} className="text-[9px] bg-[#f3f3f6] text-[#434653] font-bold px-2 py-1 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Quick interactive action buttons */}
                          <div className="flex flex-wrap sm:flex-nowrap gap-2 pt-2 border-t border-[#c3c6d5]/10">
                            <button
                              onClick={() => {
                                setFormData(prev => ({
                                  ...prev,
                                  preferredTech: tech.name,
                                  category: tech.category
                                }));
                                setActiveTab('booking');
                                triggerNotification(
                                  "Đã chọn thợ yêu thích",
                                  `Hệ thống đã tự động gán Kỹ thuật viên ${tech.name} làm thợ ưu tiên cho yêu cầu sửa chữa của bạn!`,
                                  "info"
                                );
                              }}
                              className="w-full sm:w-auto flex-grow bg-[#00357f] hover:bg-[#004aad] text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-1.5 active:scale-95"
                            >
                              <Wrench className="w-3.5 h-3.5" /> Đặt lịch ngay
                            </button>
                            <button
                              onClick={() => {
                                setIsWritingReview(false);
                                setReviewSuccess(false);
                                setSelectedReviewsTech({
                                  name: tech.name,
                                  role: tech.role,
                                  rating: tech.rating,
                                  reviews: tech.reviews + (customReviews[tech.name]?.length || 0),
                                  image: tech.image,
                                  detailedReviews: [
                                    ...(customReviews[tech.name] || []),
                                    ...tech.detailedReviews
                                  ]
                                });
                              }}
                              className="w-full sm:w-auto border border-[#c3c6d5] hover:bg-[#f9f9fc] text-[#434653] text-xs font-bold py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-1"
                            >
                              <MessageSquare className="w-3.5 h-3.5 text-[#00357f]" /> Xem đánh giá
                            </button>
                          </div>

                        </div>
                      </motion.div>
                    ))}
                  </div>
                );
              })()}

            </motion.div>
          )}

          {/* TAB 4: CUSTOMER PROFILE & HISTORY */}
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-6 space-y-6"
            >
              
              {/* Profile details header block */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                
                {/* Profile detail card */}
                <div className="lg:col-span-8 bg-white border border-[#c3c6d5]/30 p-5 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#00357f] relative flex-shrink-0">
                    <Image
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0hKJ5ZNJqmAic4V8awKOd-BnvEYq2qT6Yt7cBzC68_uKqVpXzwpMhlKhO5IaEHUWOcEF_vSFDBwO4h76YiZj93q8u7airFJ5lWWxiTsa5oJv2qJgnTImfS0OyjAF_kURU8BqJtk4_Lsl_ID1_vNaYXL5SjdpyTFo9POv4Ms_7Jk-GewjDIEJK-Zwnb25QwDrojI8MUIObxaKkgNzcA8m7DB_EUPSdcUFb3lLFtPF9fxtbk-ol8gGvC1K7K4IZJfiAFi2m8_iWOQ"
                      alt="Nguyen Van A"
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-grow space-y-3 text-center md:text-left">
                    <h2 className="text-2xl font-black text-[#00357f]">Nguyen Van A</h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-xs font-medium text-[#434653]">
                      <div className="flex items-center justify-center md:justify-start gap-1.5 text-xs text-[#434653]">
                        <Phone className="w-4 h-4 text-[#00357f]" /> 0905 123 456
                      </div>
                      <div className="flex items-center justify-center md:justify-start gap-1.5 text-xs text-[#434653]">
                        <MapPin className="w-4 h-4 text-[#00357f]" /> 123 Trần Hưng Đạo, Bình Sơn
                      </div>
                      <div className="flex items-center justify-center md:justify-start gap-1.5 text-xs text-[#434653]">
                        <Compass className="w-4 h-4 text-[#00357f]" /> Khu vực Quảng Ngãi
                      </div>
                      <div className="flex items-center justify-center md:justify-start gap-1.5 text-xs text-[#434653]">
                        <CheckCircle2 className="w-4 h-4 text-[#005c2d]" /> Thành viên từ 2022
                      </div>
                    </div>
                  </div>
                </div>

                {/* Counter status widget stats card */}
                <div className="lg:col-span-4 bg-[#00357f] text-white p-5 rounded-2xl flex flex-col justify-center items-center text-center shadow-md relative overflow-hidden">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-white/70">LƯỢT SỬ DỤNG DỊCH VỤ</span>
                  <p className="text-5xl font-black text-[#fd8b00] mt-2">12</p>
                  <p className="text-xs text-white/80 font-light mt-2">Yêu cầu sửa chữa thành công tại địa chỉ này</p>
                </div>

              </div>

              {/* Notification Settings & Simulator */}
              <section className="bg-white border border-[#c3c6d5]/30 rounded-2xl p-5 md:p-6 shadow-sm space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#c3c6d5]/20 pb-4">
                  <div className="space-y-1">
                    <h3 className="font-bold text-[#00357f] flex items-center gap-2 text-lg">
                      <BellRing className={`w-5 h-5 ${alertsEnabled ? 'text-[#fd8b00]' : 'text-gray-400'}`} />
                      Cấu hình &amp; Giả lập thông báo trực tiếp
                    </h3>
                    <p className="text-xs text-[#737784] font-medium">
                      Nhận thông báo đẩy giả lập khi thợ di chuyển, đến nơi hoặc hoàn tất sửa chữa.
                    </p>
                  </div>
                  
                  {/* Custom Toggle Switch */}
                  <label className="inline-flex items-center cursor-pointer select-none">
                    <span className="mr-3 text-xs font-bold text-[#1a1c1e]">
                      {alertsEnabled ? 'ĐANG BẬT' : 'ĐANG TẮT'}
                    </span>
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        className="sr-only" 
                        checked={alertsEnabled}
                        onChange={() => {
                          const nextState = !alertsEnabled;
                          setAlertsEnabled(nextState);
                          if (nextState) {
                            // Trigger info notification about enabled status
                            const id = `NOTIF-${Date.now()}`;
                            setToastNotifications(prev => [{
                              id,
                              title: "Đã bật thông báo",
                              message: "Hệ thống sẽ gửi cảnh báo nổi khi có cập nhật từ kỹ thuật viên.",
                              type: "system",
                              timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
                            }, ...prev]);
                            setTimeout(() => {
                              setToastNotifications(prev => prev.filter(n => n.id !== id));
                            }, 6000);
                          } else {
                            // Clear existing toasts when turning off
                            setToastNotifications([]);
                          }
                        }}
                      />
                      <div className={`block w-12 h-6 rounded-full transition-colors ${alertsEnabled ? 'bg-[#005c2d]' : 'bg-[#c3c6d5]'}`}></div>
                      <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${alertsEnabled ? 'translate-x-6' : 'translate-x-0'}`}></div>
                    </div>
                  </label>
                </div>

                {alertsEnabled ? (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                    {/* Left explanation */}
                    <div className="md:col-span-5 space-y-2">
                      <h4 className="text-sm font-bold text-[#1a1c1e]">Bảng điều khiển Giả lập (Sandbox)</h4>
                      <p className="text-xs text-[#434653] font-light leading-relaxed">
                        Nhấn nút để kiểm thử hệ thống thông báo trạng thái. Thông báo nổi sẽ hiện góc phải màn hình của bạn bất kể bạn đang ở tab nào, giúp theo dõi thợ dễ dàng.
                      </p>
                      <div className="pt-1">
                        <button
                          disabled={isSimulatingSequence}
                          onClick={startSimulationSequence}
                          className={`w-full text-xs font-bold py-2 px-4 rounded-lg flex items-center justify-center gap-2 border shadow-sm transition-all ${
                            isSimulatingSequence 
                              ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                              : 'bg-[#00357f] hover:bg-[#004aad] text-white border-[#00357f]'
                          }`}
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          {isSimulatingSequence ? `Đang giả lập chuỗi (Bước ${simStep}/4)...` : 'Kích hoạt chuỗi tự động (4 bước)'}
                        </button>
                      </div>
                    </div>

                    {/* Quick Trigger Buttons */}
                    <div className="md:col-span-7 bg-[#f9f9fc] border border-[#c3c6d5]/20 rounded-xl p-4">
                      <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-widest block mb-3">
                        KÍCH HOẠT NHANH TỪNG TRẠNG THÁI
                      </span>
                      
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          onClick={() => triggerNotification(
                            "Kỹ thuật viên bắt đầu di chuyển", 
                            "Kỹ thuật viên Nguyễn Quốc Tuấn đang di chuyển đến địa chỉ của bạn. Dự kiến đến sau 5 phút.", 
                            "info"
                          )}
                          className="bg-white hover:bg-[#00357f]/5 border border-[#c3c6d5]/30 p-2.5 rounded-lg text-left transition-all hover:border-[#00357f]/30 flex flex-col justify-between h-20"
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className="text-[10px] font-extrabold text-[#00357f] tracking-wider uppercase">Bước 1</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00357f]"></div>
                          </div>
                          <span className="text-xs font-bold text-[#1a1c1e]">Bắt đầu di chuyển</span>
                        </button>

                        <button
                          onClick={() => triggerNotification(
                            "Kỹ thuật viên đã đến nơi", 
                            "Kỹ thuật viên Nguyễn Quốc Tuấn đã có mặt tại 123 Trần Hưng Đạo và bắt đầu kiểm tra sự cố.", 
                            "arrival"
                          )}
                          className="bg-white hover:bg-[#fd8b00]/5 border border-[#c3c6d5]/30 p-2.5 rounded-lg text-left transition-all hover:border-[#fd8b00]/30 flex flex-col justify-between h-20"
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className="text-[10px] font-extrabold text-[#fd8b00] tracking-wider uppercase">Bước 2</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-[#fd8b00]"></div>
                          </div>
                          <span className="text-xs font-bold text-[#1a1c1e]">Đã đến nơi sửa chữa</span>
                        </button>

                        <button
                          onClick={() => triggerNotification(
                            "Sửa chữa hoàn tất!", 
                            "Sửa chữa mạch điện bếp đã hoàn thành xuất sắc. Thiết bị hoạt động ổn định trở lại.", 
                            "completion"
                          )}
                          className="bg-white hover:bg-[#005c2d]/5 border border-[#c3c6d5]/30 p-2.5 rounded-lg text-left transition-all hover:border-[#005c2d]/30 flex flex-col justify-between h-20"
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className="text-[10px] font-extrabold text-[#005c2d] tracking-wider uppercase">Bước 3</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-[#005c2d]"></div>
                          </div>
                          <span className="text-xs font-bold text-[#1a1c1e]">Hoàn thành công việc</span>
                        </button>

                        <button
                          onClick={() => triggerNotification(
                            "Hóa đơn điện tử sẵn sàng", 
                            "Hóa đơn mã AF-2026-000125 trị giá 1,200,000 VND đã được xuất. Quý khách có thể thanh toán trực tuyến.", 
                            "info"
                          )}
                          className="bg-white hover:bg-[#737784]/5 border border-[#c3c6d5]/30 p-2.5 rounded-lg text-left transition-all hover:border-[#737784]/30 flex flex-col justify-between h-20"
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className="text-[10px] font-extrabold text-[#737784] tracking-wider uppercase">Bước 4</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-[#737784]"></div>
                          </div>
                          <span className="text-xs font-bold text-[#1a1c1e]">Gửi hóa đơn dịch vụ</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 border border-dashed border-[#c3c6d5]/40 rounded-xl p-6 text-center text-[#737784] space-y-1">
                    <p className="text-sm font-semibold">Cảnh báo thông báo trực tiếp đang tắt</p>
                    <p className="text-xs font-light">Hãy bật công tắc ở trên để kích hoạt các tính năng mô phỏng và nhận cập nhật thợ tức thời.</p>
                  </div>
                )}
              </section>

              {/* Active Alerts section */}
              <section className="space-y-4">
                <h3 className="font-bold text-[#00357f] flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-[#fd8b00]" /> Cảnh báo &amp; Thông báo hoạt động
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Appointment Alert */}
                  <div className="bg-white border-l-4 border-[#fd8b00] p-4 rounded-lg flex gap-3 shadow-sm items-start">
                    <Calendar className="w-5 h-5 text-[#fd8b00] flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-[#1a1c1e]">Lịch hẹn sắp tới</p>
                      <p className="text-[11px] text-[#737784] font-medium">Khảo sát máy lạnh định kỳ ngày 24/10/2026</p>
                    </div>
                  </div>

                  {/* Payment Alert */}
                  <div className="bg-white border-l-4 border-[#ba1a1a] p-4 rounded-lg flex gap-3 shadow-sm items-start">
                    <AlertTriangle className="w-5 h-5 text-[#ba1a1a] flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-[#1a1c1e]">Công nợ chờ thanh toán</p>
                      <p className="text-[11px] text-[#737784] font-medium">350,000đ - Phí lắp điện ngày 15/07/2026</p>
                    </div>
                  </div>

                  {/* Warranty Alert */}
                  <div className="bg-white border-l-4 border-[#005c2d] p-4 rounded-lg flex gap-3 shadow-sm items-start">
                    <ShieldCheck className="w-5 h-5 text-[#005c2d] flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-[#1a1c1e]">Sắp hết hạn bảo hành</p>
                      <p className="text-[11px] text-[#737784] font-medium">Bình nóng lạnh hết hạn bảo hành sau 15 ngày</p>
                    </div>
                  </div>

                </div>
              </section>

              {/* Service Repair History List */}
              <section className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-[#00357f] flex items-center gap-2">
                    <History className="w-5 h-5 text-[#00357f]" /> Lịch sử sửa chữa
                  </h3>
                  <div className="flex gap-2">
                    <button className="bg-[#eeeef0] hover:bg-[#c3c6d5]/40 text-xs font-bold text-[#434653] px-3 py-1.5 rounded flex items-center gap-1 transition-colors">
                      <Filter className="w-3.5 h-3.5" /> Lọc
                    </button>
                    <button className="bg-[#eeeef0] hover:bg-[#c3c6d5]/40 text-xs font-bold text-[#434653] px-3 py-1.5 rounded flex items-center gap-1 transition-colors">
                      <Download className="w-3.5 h-3.5" /> Xuất PDF
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  
                  {/* History Item 1 */}
                  <div className="bg-white border border-[#c3c6d5]/30 rounded-2xl overflow-hidden hover:shadow-md transition-all p-5">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      <div className="lg:col-span-2">
                        <span className="text-2xl font-black text-[#00357f]">Oct 12</span>
                        <p className="text-[10px] text-[#737784] font-extrabold uppercase tracking-widest mt-0.5">2024</p>
                      </div>
                      
                      <div className="lg:col-span-4">
                        <h4 className="font-bold text-base text-[#1a1c1e]">Kitchen Electrical Circuit Repair</h4>
                        <p className="text-xs text-[#737784] font-semibold mt-1">Kỹ thuật viên: <span className="text-[#1a1c1e] font-bold">Quốc Tuấn</span></p>
                      </div>

                      <div className="lg:col-span-3">
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          <span className="bg-[#005c2d]/10 text-[#005c2d] px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1">
                            <Check className="w-3 h-3 stroke-[3]" /> Còn bảo hành
                          </span>
                          <span className="bg-[#eeeef0] text-[#434653] px-2.5 py-0.5 rounded-full text-[10px] font-bold">Aptomat x1</span>
                        </div>
                        <p className="font-black text-[#1a1c1e] text-sm">1,200,000 VND</p>
                      </div>

                      {/* Before / After comparisons images display */}
                      <div className="lg:col-span-3 flex gap-2">
                        <div className="relative w-1/2 aspect-[4/3] rounded overflow-hidden border border-[#c3c6d5]/50 bg-slate-100 group">
                          <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3SiKIiaOkSBzGzYcnuuCWw1avehVNqObPO6mDqnGNH2lFS0_DMkeR3z-mwqI4mG5YyRoyB1cmRgnYcvDqgQ6pIyl8yuR_CZcdfImB6tVbeLAI2al6GDj86duI-hEzpOsBz4pZQ6R15LUbDbeERKbkJ0RLbs48jfiZ5X6yS5jn8_oB7M1cAFo2jcl7Hs_iD2APsS3fjFG8XP4LEijK1VSP81_TnRS57ntIPO82O1_0YbX5czpyHeSCkTNqiCeQtEGa5YlK8rxyvQ"
                            alt="Kitchen Before"
                            fill
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[8px] font-black px-1 py-0.5 rounded">BEFORE</span>
                        </div>
                        
                        <div className="relative w-1/2 aspect-[4/3] rounded overflow-hidden border border-[#c3c6d5]/50 bg-slate-100 group">
                          <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0rhuMAKjuA8rpHLyiNKpEilCdZwS7HWH7Dh_nD0HeBnnWek-kXXfHfw3AUiaogfrqJetxuOvA0vum6wUxmhKDDOu4ah2ejYSkuERefM-lqxcsWzURCkJCamcKL6uRzFvhc5d5LiEZo4z70VIRCJrfdcAVBAXj-atBaLKofuTtD4T47NKOWxABtT1UyToLWEiUstmHdJKm8BieM--tzUu1BJtkgz2lUbUo7EjjYsASCDOOzepvW-K5jMSOEoEew6dD72o6ZXPFKg"
                            alt="Kitchen After"
                            fill
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute bottom-1 left-1 bg-[#00357f] text-white text-[8px] font-black px-1 py-0.5 rounded">AFTER</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* History Item 2 */}
                  <div className="bg-white border border-[#c3c6d5]/30 rounded-2xl overflow-hidden hover:shadow-md transition-all p-5">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      <div className="lg:col-span-2 opacity-50">
                        <span className="text-2xl font-black text-[#1a1c1e]">Aug 05</span>
                        <p className="text-[10px] text-[#737784] font-extrabold uppercase tracking-widest mt-0.5">2023</p>
                      </div>
                      
                      <div className="lg:col-span-4">
                        <h4 className="font-bold text-base text-[#1a1c1e]">Bathroom Plumbing Leakage</h4>
                        <p className="text-xs text-[#737784] font-semibold mt-1">Kỹ thuật viên: <span className="text-[#1a1c1e] font-bold">Minh Hoàng</span></p>
                      </div>

                      <div className="lg:col-span-3">
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          <span className="bg-[#ba1a1a]/10 text-[#ba1a1a] px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1">
                            <XCircle className="w-3 h-3 text-[#ba1a1a]" /> Hết bảo hành
                          </span>
                          <span className="bg-[#eeeef0] text-[#434653] px-2.5 py-0.5 rounded-full text-[10px] font-bold">Gioăng cao su x2</span>
                        </div>
                        <p className="font-black text-[#1a1c1e] text-sm">450,000 VND</p>
                      </div>

                      {/* Before / After comparison bathroom */}
                      <div className="lg:col-span-3 flex gap-2 grayscale">
                        <div className="relative w-1/2 aspect-[4/3] rounded overflow-hidden border border-[#c3c6d5]/50 bg-slate-100 group">
                          <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFAKPOvjWKPgfbPuavKFROFQd_xXh5G5WU3VZUDTcqGx1qlH6J-lGYWPi-G7t54ro5Wal8MH4QBerKOQIaTL9Ro2xwW5318Tv1T6kDC54KsoM-8ew5g7flWf8qKeyeUF9RHi1HwfxOXM1mCmSNgmQNqUJziRVuyWqf1-3YFMsp66SKUWqQjuHoNNKvobTg3KHeKf7r9q4TGIXXVAlrqTR8_RqWNDblkwXKMZohToaOJPd4rw5MrMWOXneZJpKNia-XrTqSfryOtQ"
                            alt="Bathroom Before"
                            fill
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[8px] font-black px-1 py-0.5 rounded">BEFORE</span>
                        </div>
                        
                        <div className="relative w-1/2 aspect-[4/3] rounded overflow-hidden border border-[#c3c6d5]/50 bg-slate-100 group">
                          <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0ya54rOPXZJZvHs1fRXdtABRChX7tG_-hVwI85XO6fO5GOyLy5vo4Wqb09QEsRYVY819Xk-ThgsR6LQDagH85yYZ1qU32NL45piZLR82LoFAVmazcPhN9cPCtzjAXcOKwRHC5o4ZERKyl-9oTy6ggSltwe5iMRW8_ZGRB2vf7wfhaxv7pCJ_6JW1DHQYXdO968lCsXDNe_fBsaKNdoVBqsWZEfhDmV9XYcMJo1aamOVNf5xOiMAC1w-o79lwxb6Koj9CsXLD0sA"
                            alt="Bathroom After"
                            fill
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute bottom-1 left-1 bg-[#00357f] text-white text-[8px] font-black px-1 py-0.5 rounded">AFTER</span>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>

                <div className="text-center pt-2">
                  <button className="text-sm font-semibold text-[#00357f] hover:underline">Xem thêm 10 bản ghi khác</button>
                </div>
              </section>

              {/* FeedBack section */}
              <section className="bg-white border border-[#c3c6d5]/30 rounded-2xl p-6 shadow-sm max-w-2xl mx-auto space-y-4">
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-[#00357f]">Ý kiến phản hồi của bạn</h4>
                  <p className="text-xs text-[#737784] font-medium">Chúng tôi luôn lắng nghe ý kiến của bạn để hoàn thiện chất lượng phục vụ tốt nhất.</p>
                </div>

                {feedbackSuccess ? (
                  <motion.div
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    className="p-4 bg-[#005c2d]/10 border border-[#005c2d]/20 text-[#005c2d] text-sm font-bold rounded-lg text-center"
                  >
                    Cảm ơn bạn đã gửi đóng góp! Ý kiến của bạn đã được ghi nhận.
                  </motion.div>
                ) : (
                  <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                    <textarea
                      rows={3}
                      required
                      value={feedback}
                      onChange={e => setFeedback(e.target.value)}
                      placeholder="Nhập ý kiến đánh giá về dịch vụ hoặc đề xuất ý kiến tại đây..."
                      className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded py-2.5 px-4 text-xs md:text-sm focus:outline-none focus:border-[#00357f] transition-all"
                    />
                    <button
                      type="submit"
                      className="w-full bg-[#00357f] text-white text-xs font-bold py-3 rounded hover:bg-[#004aad] transition-colors"
                    >
                      Gửi đánh giá dịch vụ
                    </button>
                  </form>
                )}
              </section>

            </motion.div>
          )}

          {/* TAB 6: CMS & DASHBOARD (SUPABASE INTEGRATION) */}
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8 max-w-7xl mx-auto px-4 md:px-6"
            >
              {!isCmsLoggedIn ? (
                <div className="max-w-md mx-auto my-12 bg-white rounded-3xl border border-[#c3c6d5]/40 shadow-2xl overflow-hidden p-6 md:p-8 space-y-6">
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 rounded-2xl bg-[#00357f]/5 text-[#00357f] flex items-center justify-center mx-auto">
                      <Lock className="w-8 h-8 text-[#fd8b00]" />
                    </div>
                    <h3 className="text-xl font-black text-[#00357f] tracking-tight">Đăng Nhập Hệ Thống CMS</h3>
                    <p className="text-xs text-[#737784] font-medium max-w-xs mx-auto">
                      Hệ thống quản lý nội bộ dành cho Quản trị viên (Admin), Kỹ thuật viên &amp; đối soát Khách hàng.
                    </p>
                  </div>

                  {cmsLoginError && (
                    <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3 rounded-xl text-xs font-semibold flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                      <span>{cmsLoginError}</span>
                    </div>
                  )}

                  <form onSubmit={(e) => handleCmsLogin(e)} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#434653]">Email đăng nhập</label>
                      <input 
                        type="email"
                        required
                        placeholder="ten@afive.vn"
                        value={cmsLoginEmail}
                        onChange={(e) => setCmsLoginEmail(e.target.value)}
                        className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded-xl p-3 text-sm focus:outline-none focus:border-[#00357f] focus:bg-white transition-all font-medium text-[#1a1c1e]"
                        disabled={isCmsLoggingIn}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#434653]">Mật khẩu</label>
                      <input 
                        type="password"
                        required
                        placeholder="••••••••"
                        value={cmsLoginPassword}
                        onChange={(e) => setCmsLoginPassword(e.target.value)}
                        className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded-xl p-3 text-sm focus:outline-none focus:border-[#00357f] focus:bg-white transition-all font-mono text-[#1a1c1e]"
                        disabled={isCmsLoggingIn}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isCmsLoggingIn}
                      className="w-full bg-[#00357f] text-white py-3 rounded-xl font-bold hover:bg-[#004aad] transition-colors disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer shadow-md text-xs uppercase tracking-wider"
                    >
                      {isCmsLoggingIn ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" /> Đang xác thực thông tin...
                        </>
                      ) : (
                        <>
                          <LogIn className="w-4 h-4" /> Đăng nhập hệ thống
                        </>
                      )}
                    </button>
                  </form>

                  {/* Sample accounts */}
                  <div className="border-t border-[#c3c6d5]/20 pt-5 space-y-3">
                    <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-widest block text-center">Tài khoản trải nghiệm thực tế</span>
                    <div className="grid grid-cols-1 gap-2">
                      <button
                        onClick={() => {
                          setCmsLoginEmail('admin@afive.vn');
                          setCmsLoginPassword('admin123');
                          handleCmsLogin(undefined, 'admin@afive.vn', 'admin123');
                        }}
                        className="p-3 bg-[#00357f]/5 hover:bg-[#00357f]/10 border border-[#00357f]/10 rounded-xl flex items-center justify-between text-left transition-all active:scale-[0.98] group cursor-pointer"
                        disabled={isCmsLoggingIn}
                      >
                        <div>
                          <span className="text-xs font-extrabold text-[#00357f] block group-hover:underline">1. Tài khoản Quản trị (Admin)</span>
                          <span className="text-[10px] text-[#737784] font-mono block">Email: admin@afive.vn | MK: admin123</span>
                        </div>
                        <UserCheck className="w-4 h-4 text-[#00357f]" />
                      </button>

                      <button
                        onClick={() => {
                          setCmsLoginEmail('tech@afive.vn');
                          setCmsLoginPassword('tech123');
                          handleCmsLogin(undefined, 'tech@afive.vn', 'tech123');
                        }}
                        className="p-3 bg-[#fd8b00]/5 hover:bg-[#fd8b00]/10 border border-[#fd8b00]/10 rounded-xl flex items-center justify-between text-left transition-all active:scale-[0.98] group cursor-pointer"
                        disabled={isCmsLoggingIn}
                      >
                        <div>
                          <span className="text-xs font-extrabold text-[#fd8b00] block group-hover:underline">2. Tài khoản Kỹ thuật viên (Thợ)</span>
                          <span className="text-[10px] text-[#737784] font-mono block">Email: tech@afive.vn | MK: tech123</span>
                        </div>
                        <Wrench className="w-4 h-4 text-[#fd8b00]" />
                      </button>

                      <button
                        onClick={() => {
                          setCmsLoginEmail('customer@afive.vn');
                          setCmsLoginPassword('customer123');
                          handleCmsLogin(undefined, 'customer@afive.vn', 'customer123');
                        }}
                        className="p-3 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 rounded-xl flex items-center justify-between text-left transition-all active:scale-[0.98] group cursor-pointer"
                        disabled={isCmsLoggingIn}
                      >
                        <div>
                          <span className="text-xs font-extrabold text-emerald-700 block group-hover:underline">3. Tài khoản Khách hàng</span>
                          <span className="text-[10px] text-[#737784] font-mono block">Email: customer@afive.vn | MK: customer123</span>
                        </div>
                        <User className="w-4 h-4 text-emerald-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Header section with Supabase connection state */}
                  <div className="bg-white border border-[#c3c6d5]/30 p-5 md:p-6 rounded-2xl shadow-sm space-y-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-widest block">A Five Home Care</span>
                    <h2 className="text-xl md:text-2xl font-black text-[#00357f] mt-1 flex items-center gap-2">
                      Hệ Thống CMS &amp; Quản Trị Đơn Hàng
                    </h2>
                    <p className="text-xs text-[#737784] font-medium mt-1">
                      Giải pháp quản lý, phân công thợ và theo dõi 10 bước tiến độ sửa chữa trực tuyến.
                    </p>
                  </div>
                  
                  {/* Supabase connection status card */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${isSupabaseLoaded ? 'bg-emerald-500 animate-pulse' : 'bg-[#fd8b00]'}`}></span>
                      <span className="text-xs font-bold text-[#1a1c1e]">
                        Trạng thái: {isSupabaseLoaded ? 'Đã kết nối Supabase Cloud' : 'Chạy Sandbox LocalStorage'}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          loadFromSupabase();
                          triggerNotification("Tải lại cơ sở dữ liệu", "Đang nạp dữ liệu mới nhất từ hệ thống lưu trữ.", "system");
                        }}
                        className="bg-slate-50 hover:bg-slate-100 border border-[#c3c6d5]/40 text-[#434653] text-[10px] font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
                      >
                        <RefreshCw className={`w-3 h-3 ${supabaseSyncStatus === 'syncing' ? 'animate-spin' : ''}`} /> Tải lại DB
                      </button>
                      <button
                        onClick={() => setShowSqlSchemaModal(true)}
                        className="bg-[#00357f]/5 hover:bg-[#00357f]/10 text-[#00357f] text-[10px] font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
                      >
                        <Database className="w-3 h-3 text-[#00357f]" /> Xem SQL Schema
                      </button>
                      <button
                        onClick={handleCmsLogout}
                        className="bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[10px] font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
                      >
                        <LogOut className="w-3 h-3" /> Đăng xuất
                      </button>
                    </div>
                  </div>
                </div>

                {/* Supabase warning if not configured */}
                {!isSupabaseLoaded && (
                  <div className="bg-[#fd8b00]/10 border border-[#fd8b00]/20 p-3.5 rounded-xl flex items-start gap-3 text-xs text-[#d97706]">
                    <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                    <div className="space-y-1">
                      <p className="font-bold">Chưa cấu hình Supabase Cloud DB</p>
                      <p className="font-light leading-relaxed">
                        Hệ thống đang hoạt động trong chế độ <strong>Sandbox LocalStorage</strong> độc lập để bạn có thể kiểm thử toàn bộ tính năng lập tức. Để lưu trữ vĩnh viễn trên đám mây, hãy nhấp vào <strong>Xem SQL Schema</strong> ở bên phải, chạy lệnh SQL trong dự án Supabase của bạn và điền <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> vào biến môi trường!
                      </p>
                    </div>
                  </div>
                )}
                
                {/* Supabase Success/Error Alerts */}
                {supabaseSyncStatus === 'success' && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-xl text-xs flex items-center gap-2 animate-fade-in">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Đồng bộ thành công! Toàn bộ thay đổi đã được cập nhật đồng nhất lên Supabase Cloud và Bộ nhớ đệm.</span>
                  </div>
                )}
                {supabaseSyncStatus === 'error' && (
                  <div className="bg-[#ba1a1a]/10 border border-[#ba1a1a]/20 text-[#ba1a1a] p-3.5 rounded-xl text-xs flex items-start gap-2 animate-fade-in">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <div className="space-y-0.5">
                      <p className="font-bold">Lỗi đồng bộ dữ liệu:</p>
                      <p className="font-light">{supabaseSyncError}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Role-Based Access Control Switcher Banner */}
              <div className="bg-gradient-to-r from-[#00357f] to-[#001c45] text-white p-5 rounded-2xl shadow-md space-y-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#fd8b00] font-extrabold uppercase tracking-widest block">PHÂN QUYỀN VAI TRÒ HỆ THỐNG</span>
                    <h3 className="text-base font-bold flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#fd8b00]" /> Giả lập phiên làm việc (Role Simulation)
                    </h3>
                    <p className="text-xs text-white/70 font-light">
                      Chọn vai trò tương ứng để giao diện tự động bật/tắt các quyền thao tác thực tế theo yêu cầu.
                    </p>
                  </div>

                  {/* Role Selector Buttons */}
                  <div className="bg-white/10 p-1 rounded-xl flex gap-1 w-full md:w-auto">
                    {[
                      { id: 'admin', label: 'Quản trị (Admin)', icon: UserCheck, desc: 'Có toàn quyền: tạo, xóa, điều phối thợ, cập nhật 10 bước, xem biểu đồ tài chính.' },
                      { id: 'technician', label: 'Kỹ thuật viên', icon: Wrench, desc: 'Xem đơn được phân công, cập nhật ghi chú thực tế, cập nhật 10 bước tiến độ đơn hàng.' },
                      { id: 'customer', label: 'Khách hàng', icon: User, desc: 'Tự do đặt lịch mới, tra cứu tiến độ thời gian thực, chấm điểm thợ, mô phỏng bản đồ di chuyển.' }
                    ].map((role) => {
                      const isActive = cmsRole === role.id;
                      return (
                        <button
                          key={role.id}
                          onClick={() => {
                            setCmsRole(role.id as any);
                            triggerNotification(
                              `Đã chuyển sang vai trò: ${role.label}`,
                              role.desc,
                              "system"
                            );
                          }}
                          className={`flex-grow md:flex-grow-0 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            isActive 
                              ? 'bg-[#fd8b00] text-white shadow-md' 
                              : 'hover:bg-white/5 text-white/80'
                          }`}
                        >
                          <role.icon className="w-3.5 h-3.5" />
                          <span>{role.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sub-technician filter selection (Only if role is technician) */}
                {cmsRole === 'technician' && (
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs animate-fade-in">
                    <div className="flex items-center gap-2">
                      <span className="text-[#fd8b00] font-black">Nhận diện Kỹ thuật viên:</span>
                      <select
                        value={selectedCmsTech}
                        onChange={(e) => setSelectedCmsTech(e.target.value)}
                        className="bg-slate-800 text-white border border-white/20 rounded px-2.5 py-1.5 font-bold focus:outline-none"
                      >
                        {ALL_TECHNICIANS.map((t) => (
                          <option key={t.name} value={t.name}>
                            {t.name} ({t.role})
                          </option>
                        ))}
                      </select>
                    </div>
                    <p className="text-white/70 font-light text-[11px] italic">
                      Hệ thống tự động lọc danh sách chỉ hiển thị các đơn hàng do thợ <strong>{selectedCmsTech}</strong> phụ trách.
                    </p>
                  </div>
                )}
              </div>

              {/* Dynamic Financial Metrics (Show only to Admin) */}
              {cmsRole === 'admin' && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
                  {/* Metric 1 */}
                  <div className="bg-white border border-[#c3c6d5]/30 p-5 rounded-2xl shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-[#737784]">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider">Tổng Đơn Hàng</span>
                      <Activity className="w-4 h-4 text-[#00357f]" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-2xl md:text-3xl font-black text-[#1a1c1e]">{requests.length}</h4>
                      <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                        +100% hoạt động tốt
                      </p>
                    </div>
                  </div>

                  {/* Metric 2 */}
                  <div className="bg-white border border-[#c3c6d5]/30 p-5 rounded-2xl shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-[#737784]">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider">Tổng Doanh Thu Ước Tính</span>
                      <DollarSign className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-2xl md:text-3xl font-black text-[#1a1c1e]">
                        {requests.reduce((sum, r) => {
                          const matsCost = r.materials?.reduce((s, m) => s + (m.cost || 0), 0) || 0;
                          return sum + matsCost;
                        }, 0).toLocaleString('vi-VN')} đ
                      </h4>
                      <p className="text-[10px] text-[#00357f] font-medium leading-none">
                        Dựa trên vật tư &amp; hỗ trợ kỹ thuật thực tế
                      </p>
                    </div>
                  </div>

                  {/* Metric 3 */}
                  <div className="bg-white border border-[#c3c6d5]/30 p-5 rounded-2xl shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-[#737784]">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider">Lợi Nhuận Ước Tính (40%)</span>
                      <Sparkles className="w-4 h-4 text-[#fd8b00]" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-2xl md:text-3xl font-black text-emerald-600">
                        {Math.round(requests.reduce((sum, r) => {
                          const matsCost = r.materials?.reduce((s, m) => s + (m.cost || 0), 0) || 0;
                          return sum + matsCost;
                        }, 0) * 0.4).toLocaleString('vi-VN')} đ
                      </h4>
                      <p className="text-[10px] text-[#737784] font-medium leading-none">
                        Đã trừ chi phí nhập vật tư gốc
                      </p>
                    </div>
                  </div>

                  {/* Metric 4 */}
                  <div className="bg-white border border-[#c3c6d5]/30 p-5 rounded-2xl shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-[#737784]">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider">Trung Bình Đánh Giá Thợ</span>
                      <Star className="w-4 h-4 text-[#fd8b00] fill-current" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-2xl md:text-3xl font-black text-[#1a1c1e]">4.9 <span className="text-xs font-normal text-slate-400">/ 5.0</span></h4>
                      <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                        Từ {requests.filter(r => r.rating).length} lượt đánh giá thực tế
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Main CMS Request Directory Panel */}
              <div className="bg-white border border-[#c3c6d5]/30 rounded-2xl shadow-sm overflow-hidden">
                {/* Panel Header & Filters */}
                <div className="p-5 border-b border-[#c3c6d5]/20 bg-slate-50 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="font-bold text-base text-[#00357f] flex items-center gap-2">
                        <ClipboardList className="w-5 h-5 text-[#fd8b00]" /> Danh Sách Yêu Cầu Sửa Chữa ({
                          requests.filter(r => {
                            if (cmsRole === 'technician') return r.technician?.name === selectedCmsTech;
                            if (cmsRole === 'customer') return r.phone.replace(/\s+/g, '') === searchQuery.replace(/\s+/g, '') || r.name.toLowerCase().includes(cmsSearchQuery.toLowerCase());
                            return true;
                          }).length
                        } đơn hàng)
                      </h3>
                      <p className="text-xs text-[#737784] font-medium mt-0.5">
                        {cmsRole === 'admin' && 'Phân quyền Admin: Toàn quyền cập nhật đơn hàng, chỉ định kỹ thuật viên và xóa.'}
                        {cmsRole === 'technician' && `Đang xem danh sách nhiệm vụ được giao cho thợ: ${selectedCmsTech}.`}
                        {cmsRole === 'customer' && 'Danh sách yêu cầu sửa chữa đã gửi của riêng bạn.'}
                      </p>
                    </div>

                    {/* Actions button */}
                    <div className="flex gap-2 shrink-0 w-full sm:w-auto">
                      {cmsRole === 'admin' && (
                        <button
                          onClick={() => {
                            setCmsForm({
                              name: '',
                              phone: '',
                              address: '',
                              region: 'binhson',
                              category: 'elec',
                              device: '',
                              preferredTime: new Date().toISOString().substring(0, 16),
                              description: '',
                              notes: '',
                              status: 1,
                              technicianName: 'Nguyễn Văn An'
                            });
                            setIsCmsCreateModalOpen(true);
                          }}
                          className="w-full sm:w-auto bg-[#00357f] hover:bg-[#004aad] text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
                        >
                          <Plus className="w-4 h-4" /> Tạo Đơn Hàng Mới
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Filters Line */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {/* Search Field */}
                    <div className="relative flex-grow max-w-sm">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#737784]">
                        <Sliders className="w-3.5 h-3.5 rotate-90" />
                      </span>
                      <input
                        type="text"
                        value={cmsSearchQuery}
                        onChange={(e) => setCmsSearchQuery(e.target.value)}
                        placeholder="Tìm theo Mã đơn, Họ tên, SĐT khách..."
                        className="w-full pl-9 bg-white border border-[#c3c6d5]/50 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-[#00357f] transition-all"
                      />
                    </div>

                    {/* Status Filter */}
                    <select
                      value={cmsStatusFilter}
                      onChange={(e) => setCmsStatusFilter(e.target.value)}
                      className="bg-white border border-[#c3c6d5]/50 rounded-xl py-2 px-3 text-xs text-[#434653] font-semibold focus:outline-none"
                    >
                      <option value="all">Tất cả giai đoạn (1-10)</option>
                      <option value="incoming">Yêu cầu mới (Gđ 1-2)</option>
                      <option value="processing">Đang sửa chữa (Gđ 3-8)</option>
                      <option value="completed">Đã hoàn thành (Gđ 9-10)</option>
                    </select>

                    {/* Region Filter */}
                    <select
                      value={cmsRegionFilter}
                      onChange={(e) => setCmsRegionFilter(e.target.value)}
                      className="bg-white border border-[#c3c6d5]/50 rounded-xl py-2 px-3 text-xs text-[#434653] font-semibold focus:outline-none"
                    >
                      <option value="all">Tất cả khu vực</option>
                      <option value="binhson">Bình Sơn</option>
                      <option value="quangngai">TP. Quảng Ngãi</option>
                      <option value="sontinh">Sơn Tịnh</option>
                      <option value="tunghia">Tư Nghĩa</option>
                    </select>
                  </div>
                </div>

                {/* Directory Records Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#f3f3f6] text-[#737784] font-extrabold uppercase tracking-wider border-b border-[#c3c6d5]/30">
                        <th className="p-4 w-32">Mã Đơn &amp; Ngày</th>
                        <th className="p-4 w-48">Khách Hàng &amp; Địa Chỉ</th>
                        <th className="p-4 w-48">Mô Tả &amp; Thiết Bị</th>
                        <th className="p-4 w-40">Kỹ Thuật Viên Giao</th>
                        <th className="p-4">Trạng Thái (10 Bước)</th>
                        <th className="p-4 w-32 text-right">Chi Phí</th>
                        <th className="p-4 w-32 text-center">Thao Tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#c3c6d5]/20 font-medium text-[#1a1c1e]">
                      {requests
                        .filter((r) => {
                          // 1. Role-based constraints filters
                          if (cmsRole === 'technician') {
                            return r.technician?.name === selectedCmsTech;
                          }
                          if (cmsRole === 'customer') {
                            // in preview fallback, show all, or if they searched for their phone, show theirs
                            const matchesSearch = r.id.toLowerCase().includes(cmsSearchQuery.toLowerCase()) ||
                                                  r.name.toLowerCase().includes(cmsSearchQuery.toLowerCase()) ||
                                                  r.phone.includes(cmsSearchQuery);
                            return matchesSearch;
                          }
                          return true;
                        })
                        .filter((r) => {
                          // 2. Filter states
                          const matchQuery = r.id.toLowerCase().includes(cmsSearchQuery.toLowerCase()) ||
                                             r.name.toLowerCase().includes(cmsSearchQuery.toLowerCase()) ||
                                             r.phone.includes(cmsSearchQuery);
                          
                          let matchStatus = true;
                          if (cmsStatusFilter === 'incoming') matchStatus = r.status <= 2;
                          else if (cmsStatusFilter === 'processing') matchStatus = r.status > 2 && r.status < 9;
                          else if (cmsStatusFilter === 'completed') matchStatus = r.status >= 9;

                          let matchRegion = true;
                          if (cmsRegionFilter !== 'all') matchRegion = r.region === cmsRegionFilter;

                          return matchQuery && matchStatus && matchRegion;
                        })
                        .map((req) => {
                          const matsCost = req.materials?.reduce((sum, m) => sum + (m.cost || 0), 0) || 0;
                          
                          return (
                            <tr key={req.id} className="hover:bg-slate-50/50 transition-colors">
                              {/* Order ID & Created At */}
                              <td className="p-4">
                                <div className="space-y-1">
                                  <span className="font-extrabold text-[#00357f] block font-mono">{req.id}</span>
                                  <span className="text-[10px] text-[#737784] font-bold block">{req.createdAt}</span>
                                </div>
                              </td>

                              {/* Customer Information */}
                              <td className="p-4">
                                <div className="space-y-0.5 max-w-[190px]">
                                  <p className="font-extrabold text-[#1a1c1e] truncate">{req.name}</p>
                                  <p className="text-[11px] font-mono text-[#737784]">{req.phone}</p>
                                  <p className="text-[10px] text-[#737784] truncate" title={req.address}>
                                    <MapPin className="w-2.5 h-2.5 inline mr-0.5 text-[#fd8b00]" /> {req.address}
                                  </p>
                                </div>
                              </td>

                              {/* Description */}
                              <td className="p-4">
                                <div className="space-y-0.5 max-w-[190px]">
                                  <p className="font-bold text-[#1a1c1e] truncate">{req.device}</p>
                                  <p className="text-[10px] text-[#737784] truncate" title={req.description}>
                                    {req.description}
                                  </p>
                                  <div className="flex gap-1.5 pt-1">
                                    <span className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                                      {req.category === 'elec' ? 'Điện' : req.category === 'water' ? 'Nước' : req.category === 'appliance' ? 'Gia dụng' : 'Khác'}
                                    </span>
                                    {req.hasWarranty && (
                                      <span className="text-[9px] bg-[#005c2d]/10 text-[#005c2d] px-1.5 py-0.5 rounded font-bold">
                                        Bảo hành
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </td>

                              {/* Assigned Technician */}
                              <td className="p-4">
                                <div className="flex items-center gap-2">
                                  <div className="space-y-0.5">
                                    <p className="font-bold text-[#1a1c1e]">{req.technician?.name || 'Chưa gán thợ'}</p>
                                    <p className="text-[10px] text-[#737784] leading-none">{req.technician?.role || '---'}</p>
                                  </div>
                                </div>
                              </td>

                              {/* 10-Stage Visual Indicator */}
                              <td className="p-4">
                                <div className="space-y-1 max-w-[280px]">
                                  <div className="flex justify-between text-[10px] font-bold">
                                    <span className="text-[#00357f]">Gđ {req.status}/10</span>
                                    <span className="text-[#737784] truncate max-w-[140px]" title={statusNames[req.status - 1]}>
                                      {statusNames[req.status - 1]}
                                    </span>
                                  </div>
                                  
                                  {/* Color coded progress steps */}
                                  <div className="w-full h-2.5 bg-[#eeeef0] rounded-full overflow-hidden flex gap-0.5 p-0.5">
                                    {Array.from({ length: 10 }).map((_, i) => {
                                      const isPassed = i < req.status;
                                      const isActive = i === req.status - 1;
                                      return (
                                        <div 
                                          key={i} 
                                          className={`flex-grow h-full rounded-sm transition-all ${
                                            isActive 
                                              ? 'bg-gradient-to-r from-[#00357f] to-[#fd8b00] scale-y-110' 
                                              : isPassed 
                                                ? 'bg-[#00357f]' 
                                                : 'bg-[#cbd5e1]/40'
                                          }`}
                                        />
                                      );
                                    })}
                                  </div>
                                </div>
                              </td>

                              {/* Dynamic Total Cost calculated */}
                              <td className="p-4 text-right">
                                <span className="font-extrabold text-[#1a1c1e] font-mono">
                                  {matsCost.toLocaleString('vi-VN')} đ
                                </span>
                              </td>

                              {/* Active Action Controls depending on roles */}
                              <td className="p-4 text-center">
                                <div className="flex items-center justify-center gap-1.5">
                                  {/* Common Details button */}
                                  <button
                                    onClick={() => {
                                      setSearchQuery(req.id);
                                      setActiveTab('tracking');
                                      triggerNotification("Chuyển trang tra cứu", `Đang xem tiến độ chi tiết đơn ${req.id}`, "info");
                                    }}
                                    className="bg-white hover:bg-slate-50 border border-[#c3c6d5]/50 text-[#00357f] px-2.5 py-1 rounded text-[10px] font-bold transition-all active:scale-95"
                                    title="Tra cứu trực quan"
                                  >
                                    Xem chi tiết
                                  </button>

                                  {/* Admin role commands */}
                                  {cmsRole === 'admin' && (
                                    <>
                                      <button
                                        onClick={() => {
                                          setCmsEditingRequest(req);
                                          setCmsForm({
                                            name: req.name,
                                            phone: req.phone,
                                            address: req.address,
                                            region: req.region,
                                            category: req.category,
                                            device: req.device,
                                            preferredTime: req.preferredTime,
                                            description: req.description || '',
                                            notes: req.notes || '',
                                            status: req.status,
                                            technicianName: req.technician?.name || 'Nguyễn Văn An'
                                          });
                                          setIsCmsEditModalOpen(true);
                                        }}
                                        className="bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 p-1 rounded transition-all"
                                        title="Chỉnh sửa đơn hàng"
                                      >
                                        <Sliders className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        onClick={() => {
                                          if (confirm(`Bạn chắc chắn muốn xóa đơn hàng ${req.id} của khách ${req.name}?`)) {
                                            const filtered = requests.filter(o => o.id !== req.id);
                                            setRequests(filtered);
                                            localStorage.setItem('afive_requests', JSON.stringify(filtered));
                                            syncToSupabase(filtered);
                                            triggerNotification("Đã xóa đơn hàng", `Đơn hàng ${req.id} đã được loại bỏ khỏi hệ thống.`, "system");
                                          }
                                        }}
                                        className="bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 p-1 rounded transition-all"
                                        title="Xóa đơn hàng"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </>
                                  )}

                                  {/* Technician quick steps updater */}
                                  {cmsRole === 'technician' && (
                                    <div className="flex gap-1">
                                      <button
                                        disabled={req.status >= 10}
                                        onClick={() => {
                                          const nextStatus = Math.min(req.status + 1, 10);
                                          const updated = requests.map(o => o.id === req.id ? { ...o, status: nextStatus } : o);
                                          setRequests(updated);
                                          localStorage.setItem('afive_requests', JSON.stringify(updated));
                                          syncToSupabase(updated);
                                          triggerNotification(
                                            "Cập nhật tiến độ", 
                                            `Thợ ${selectedCmsTech} đã chuyển đơn ${req.id} lên Giai đoạn ${nextStatus}: ${statusNames[nextStatus - 1]}`,
                                            "system"
                                          );
                                        }}
                                        className="bg-[#00357f] text-white hover:bg-[#004aad] px-2 py-1 rounded text-[10px] font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                      >
                                        +1 GĐ
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>

                  {requests.filter((r) => {
                    if (cmsRole === 'technician') return r.technician?.name === selectedCmsTech;
                    return true;
                  }).length === 0 && (
                    <div className="p-8 text-center text-[#737784] space-y-2">
                      <p className="font-bold text-sm">Không tìm thấy yêu cầu sửa chữa nào</p>
                      <p className="text-xs font-light">Hãy thử thay đổi bộ lọc tìm kiếm hoặc vai trò giả lập ở phía trên.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Modals for creating and editing */}
              {/* SQL Schema Modal Help */}
              {showSqlSchemaModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowSqlSchemaModal(false)} />
                  <div className="relative bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col border border-[#c3c6d5]/40 z-10 animate-scale-up">
                    <div className="p-5 border-b border-[#c3c6d5]/20 flex justify-between items-center bg-slate-50">
                      <h4 className="font-bold text-[#00357f] text-base flex items-center gap-1.5">
                        <Database className="w-5 h-5 text-[#fd8b00]" /> Supabase SQL Schema Script
                      </h4>
                      <button onClick={() => setShowSqlSchemaModal(false)} className="text-slate-400 hover:text-slate-600 font-bold text-lg">×</button>
                    </div>
                    <div className="p-5 overflow-y-auto space-y-4 text-xs">
                      <p className="text-[#434653] leading-relaxed">
                        Hãy copy mã SQL dưới đây và dán vào phần <strong>SQL Editor</strong> trong bảng điều khiển Supabase của bạn. Lệnh này sẽ tự động tạo bảng có cấu trúc tương thích hoàn chỉnh, cấp quyền bảo mật và tạo dữ liệu thợ mẫu.
                      </p>
                      
                      <div className="relative">
                        <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto font-mono text-[11px] leading-relaxed max-h-80 select-all">
                          {SUPABASE_SQL_SCHEMA}
                        </pre>
                        <span className="absolute top-2 right-2 bg-[#fd8b00] text-white text-[9px] font-bold px-2 py-1 rounded">Bôi đen &amp; Copy</span>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-[#c3c6d5]/20 flex justify-end">
                      <button
                        onClick={() => setShowSqlSchemaModal(false)}
                        className="bg-[#00357f] hover:bg-[#004aad] text-white text-xs font-bold py-2 px-5 rounded-lg transition-colors"
                      >
                        Đồng ý và đóng
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Create/Add Order Modal */}
              {isCmsCreateModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCmsCreateModalOpen(false)} />
                  <div className="relative bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col border border-[#c3c6d5]/40 z-10 animate-scale-up">
                    <div className="p-5 border-b border-[#c3c6d5]/20 flex justify-between items-center bg-slate-50">
                      <h4 className="font-bold text-[#00357f] text-base flex items-center gap-1.5">
                        <Plus className="w-5 h-5 text-[#fd8b00]" /> Thêm Yêu Cầu Sửa Chữa Mới (Admin)
                      </h4>
                      <button onClick={() => setIsCmsCreateModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold text-lg">×</button>
                    </div>
                    <div className="p-5 overflow-y-auto space-y-4 text-xs">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Tên khách hàng *</label>
                          <input 
                            type="text" 
                            value={cmsForm.name} 
                            onChange={(e) => setCmsForm({...cmsForm, name: e.target.value})}
                            placeholder="Nguyễn Thị B"
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none focus:border-[#00357f]"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Số điện thoại *</label>
                          <input 
                            type="tel" 
                            value={cmsForm.phone} 
                            onChange={(e) => setCmsForm({...cmsForm, phone: e.target.value})}
                            placeholder="0987 654 321"
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none focus:border-[#00357f]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-[#434653]">Địa chỉ chi tiết *</label>
                        <input 
                          type="text" 
                          value={cmsForm.address} 
                          onChange={(e) => setCmsForm({...cmsForm, address: e.target.value})}
                          placeholder="Thôn Vạn Tường, xã Bình Hải, Bình Sơn"
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none focus:border-[#00357f]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Khu vực</label>
                          <select 
                            value={cmsForm.region} 
                            onChange={(e) => setCmsForm({...cmsForm, region: e.target.value})}
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none"
                          >
                            <option value="binhson">Bình Sơn</option>
                            <option value="quangngai">TP. Quảng Ngãi</option>
                            <option value="sontinh">Sơn Tịnh</option>
                            <option value="tunghia">Tư Nghĩa</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Phân loại sự cố</label>
                          <select 
                            value={cmsForm.category} 
                            onChange={(e) => setCmsForm({...cmsForm, category: e.target.value})}
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none"
                          >
                            <option value="elec">Hệ thống Điện</option>
                            <option value="water">Hệ thống Nước</option>
                            <option value="appliance">Thiết bị gia dụng</option>
                            <option value="other">Loại khác</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Thiết bị hư hại</label>
                          <input 
                            type="text" 
                            value={cmsForm.device} 
                            onChange={(e) => setCmsForm({...cmsForm, device: e.target.value})}
                            placeholder="Điều hòa đai kin 12000 BTU"
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none focus:border-[#00357f]"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Thời gian sửa chữa</label>
                          <input 
                            type="datetime-local" 
                            value={cmsForm.preferredTime} 
                            onChange={(e) => setCmsForm({...cmsForm, preferredTime: e.target.value})}
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-[#434653]">Mô tả hiện trạng hư hỏng</label>
                        <textarea 
                          rows={2}
                          value={cmsForm.description} 
                          onChange={(e) => setCmsForm({...cmsForm, description: e.target.value})}
                          placeholder="Mở nguồn lên không thấy lạnh, cục nóng không quay..."
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none focus:border-[#00357f]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Phân công Kỹ thuật viên</label>
                          <select 
                            value={cmsForm.technicianName} 
                            onChange={(e) => setCmsForm({...cmsForm, technicianName: e.target.value})}
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none"
                          >
                            {ALL_TECHNICIANS.map(t => (
                              <option key={t.name} value={t.name}>{t.name} ({t.role})</option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Giai đoạn tiến độ khởi điểm</label>
                          <select 
                            value={cmsForm.status} 
                            onChange={(e) => setCmsForm({...cmsForm, status: parseInt(e.target.value)})}
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none"
                          >
                            {Array.from({ length: 10 }).map((_, i) => (
                              <option key={i} value={i + 1}>Gđ {i + 1}: {statusNames[i]}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-[#c3c6d5]/20 flex justify-end gap-2">
                      <button
                        onClick={() => setIsCmsCreateModalOpen(false)}
                        className="border border-[#c3c6d5] text-[#434653] font-bold py-2 px-4 rounded-lg hover:bg-slate-100"
                      >
                        Hủy bỏ
                      </button>
                      <button
                        onClick={() => {
                          if (!cmsForm.name || !cmsForm.phone || !cmsForm.address) {
                            alert('Vui lòng điền đầy đủ các thông tin bắt buộc.');
                            return;
                          }
                          const newId = `AF-2026-${Math.floor(100000 + Math.random() * 900000)}`;
                          const selectedTech = ALL_TECHNICIANS.find(t => t.name === cmsForm.technicianName) || ALL_TECHNICIANS[0];
                          
                          const newReq: RepairRequest = {
                            id: newId,
                            name: cmsForm.name,
                            phone: cmsForm.phone,
                            address: cmsForm.address,
                            region: cmsForm.region,
                            category: cmsForm.category,
                            device: cmsForm.device || 'Thiết bị tổng hợp',
                            preferredTime: cmsForm.preferredTime || new Date().toISOString(),
                            description: cmsForm.description,
                            notes: cmsForm.notes,
                            status: cmsForm.status,
                            materials: [
                              { name: 'Phí kiểm tra & tư vấn ban đầu', cost: 0 },
                              { name: 'Chi phí thi công lắp ráp gốc', cost: 200000 }
                            ],
                            technician: {
                              name: selectedTech.name,
                              role: selectedTech.role,
                              rating: selectedTech.rating,
                              reviews: selectedTech.reviews,
                              image: selectedTech.image,
                              detailedReviews: selectedTech.detailedReviews
                            },
                            createdAt: new Date().toISOString().split('T')[0]
                          };

                          const updated = [newReq, ...requests];
                          setRequests(updated);
                          localStorage.setItem('afive_requests', JSON.stringify(updated));
                          syncToSupabase(updated);
                          setIsCmsCreateModalOpen(false);
                          triggerNotification("Đã khởi tạo đơn hàng mới", `Thành công tạo đơn hàng ${newId} cho khách ${cmsForm.name}`, "system");
                        }}
                        className="bg-[#00357f] hover:bg-[#004aad] text-white font-bold py-2 px-5 rounded-lg transition-colors"
                      >
                        Khởi tạo đơn hàng
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Edit/Update Order Modal */}
              {isCmsEditModalOpen && cmsEditingRequest && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCmsEditModalOpen(false)} />
                  <div className="relative bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col border border-[#c3c6d5]/40 z-10 animate-scale-up">
                    <div className="p-5 border-b border-[#c3c6d5]/20 flex justify-between items-center bg-slate-50">
                      <h4 className="font-bold text-[#00357f] text-base flex items-center gap-1.5">
                        <Sliders className="w-5 h-5 text-[#fd8b00]" /> Cập Nhật Thông Tin &amp; Giao Việc Đơn: {cmsEditingRequest.id}
                      </h4>
                      <button onClick={() => setIsCmsEditModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold text-lg">×</button>
                    </div>
                    <div className="p-5 overflow-y-auto space-y-4 text-xs">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Họ tên khách hàng</label>
                          <input 
                            type="text" 
                            value={cmsForm.name} 
                            onChange={(e) => setCmsForm({...cmsForm, name: e.target.value})}
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Số điện thoại</label>
                          <input 
                            type="tel" 
                            value={cmsForm.phone} 
                            onChange={(e) => setCmsForm({...cmsForm, phone: e.target.value})}
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-[#434653]">Địa chỉ bàn giao sửa chữa</label>
                        <input 
                          type="text" 
                          value={cmsForm.address} 
                          onChange={(e) => setCmsForm({...cmsForm, address: e.target.value})}
                          className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Chỉ định Kỹ thuật viên phụ trách *</label>
                          <select 
                            value={cmsForm.technicianName} 
                            onChange={(e) => setCmsForm({...cmsForm, technicianName: e.target.value})}
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none font-bold text-[#00357f]"
                          >
                            {ALL_TECHNICIANS.map(t => (
                              <option key={t.name} value={t.name}>{t.name} ({t.role})</option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Thiết bị</label>
                          <input 
                            type="text" 
                            value={cmsForm.device} 
                            onChange={(e) => setCmsForm({...cmsForm, device: e.target.value})}
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Tiến độ Giai đoạn (1 đến 10)</label>
                          <select 
                            value={cmsForm.status} 
                            onChange={(e) => setCmsForm({...cmsForm, status: parseInt(e.target.value)})}
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none font-bold text-[#fd8b00]"
                          >
                            {Array.from({ length: 10 }).map((_, i) => (
                              <option key={i} value={i + 1}>Gđ {i + 1}: {statusNames[i]}</option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="font-bold text-[#434653]">Ghi chú kỹ thuật thợ thực tế</label>
                          <input 
                            type="text" 
                            value={cmsForm.notes} 
                            onChange={(e) => setCmsForm({...cmsForm, notes: e.target.value})}
                            placeholder="Mô tả phụ tùng, hỏng hóc thực tế..."
                            className="w-full bg-[#f3f3f6] border border-[#c3c6d5]/50 rounded p-2 focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Materials dynamic pricing panel */}
                      <div className="bg-slate-50 border border-[#c3c6d5]/20 p-4 rounded-xl space-y-2">
                        <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-widest block">Chi tiết vật tư &amp; Hóa đơn sửa chữa</span>
                        <div className="space-y-2">
                          {cmsEditingRequest.materials?.map((m, idx) => (
                            <div key={idx} className="flex justify-between items-center text-[11px] bg-white p-2 rounded border border-slate-200">
                              <span className="font-bold text-[#1a1c1e]">{m.name}</span>
                              <span className="font-mono text-[#00357f] font-extrabold">{m.cost.toLocaleString('vi-VN')} đ</span>
                            </div>
                          ))}
                        </div>
                        <p className="text-[10px] italic text-[#737784] text-right">Tổng giá trị đơn hiện hữu: {
                          cmsEditingRequest.materials?.reduce((s, m) => s + (m.cost || 0), 0).toLocaleString('vi-VN')
                        } đ</p>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-[#c3c6d5]/20 flex justify-end gap-2">
                      <button
                        onClick={() => setIsCmsEditModalOpen(false)}
                        className="border border-[#c3c6d5] text-[#434653] font-bold py-2 px-4 rounded-lg hover:bg-slate-100"
                      >
                        Hủy bỏ
                      </button>
                      <button
                        onClick={() => {
                          const selectedTech = ALL_TECHNICIANS.find(t => t.name === cmsForm.technicianName) || ALL_TECHNICIANS[0];
                          
                          const updated = requests.map(r => {
                            if (r.id === cmsEditingRequest.id) {
                              return {
                                ...r,
                                name: cmsForm.name,
                                phone: cmsForm.phone,
                                address: cmsForm.address,
                                region: cmsForm.region,
                                category: cmsForm.category,
                                device: cmsForm.device,
                                preferredTime: cmsForm.preferredTime,
                                notes: cmsForm.notes,
                                status: cmsForm.status,
                                technician: {
                                  name: selectedTech.name,
                                  role: selectedTech.role,
                                  rating: selectedTech.rating,
                                  reviews: selectedTech.reviews,
                                  image: selectedTech.image,
                                  detailedReviews: selectedTech.detailedReviews
                                }
                              };
                            }
                            return r;
                          });

                          setRequests(updated);
                          localStorage.setItem('afive_requests', JSON.stringify(updated));
                          syncToSupabase(updated);
                          setIsCmsEditModalOpen(false);
                          triggerNotification("Đã cập nhật đơn hàng", `Thành công đồng bộ dữ liệu mới đơn hàng ${cmsEditingRequest.id}`, "system");
                        }}
                        className="bg-[#00357f] hover:bg-[#004aad] text-white font-bold py-2 px-5 rounded-lg transition-colors"
                      >
                        Lưu Thay Đổi
                      </button>
                    </div>
                  </div>
                </div>
              )}
                </>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer Branding Area */}
      <footer className="bg-[#f3f3f6] border-t border-[#c3c6d5]/30">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#00357f] flex items-center justify-center text-white font-bold text-lg">
                A5
              </div>
              <span className="font-sans font-extrabold text-base text-[#00357f] tracking-tight">
                A FIVE HOME CARE
              </span>
            </div>
            <p className="text-xs text-[#434653] font-light leading-relaxed">
              Giải pháp chăm sóc nhà cửa chuyên nghiệp tại Bình Sơn, Quảng Ngãi. Tin cậy - Tận tâm - Tốc độ phục vụ hàng đầu.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase text-[#00357f] tracking-wider mb-4">Dịch vụ</h4>
            <ul className="space-y-2 text-xs font-medium text-[#434653]">
              <li><button onClick={() => { setFormData(f => ({ ...f, category: 'elec' })); setActiveTab('booking'); }} className="hover:text-[#00357f] transition-colors hover:underline text-left">Sửa chữa điện gia dụng</button></li>
              <li><button onClick={() => { setFormData(f => ({ ...f, category: 'water' })); setActiveTab('booking'); }} className="hover:text-[#00357f] transition-colors hover:underline text-left">Dịch vụ sửa đường nước</button></li>
              <li><button onClick={() => { setFormData(f => ({ ...f, category: 'appliance' })); setActiveTab('booking'); }} className="hover:text-[#00357f] transition-colors hover:underline text-left">Bảo trì thiết bị gia đình</button></li>
              <li><button onClick={() => { setFormData(f => ({ ...f, category: 'other' })); setActiveTab('booking'); }} className="hover:text-[#00357f] transition-colors hover:underline text-left">Emergency 24/7 Service</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase text-[#00357f] tracking-wider mb-4">Chính sách</h4>
            <ul className="space-y-2 text-xs font-medium text-[#434653]">
              <li><a href="#" className="hover:text-[#00357f] transition-colors hover:underline">Chính sách bảo hành</a></li>
              <li><a href="#" className="hover:text-[#00357f] transition-colors hover:underline">Chính sách quyền riêng tư</a></li>
              <li><a href="#" className="hover:text-[#00357f] transition-colors hover:underline">Điều khoản sử dụng</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase text-[#00357f] tracking-wider mb-1">Khu vực phục vụ</h4>
            <p className="text-xs text-[#434653]">Bình Sơn, Sơn Tịnh, TP. Quảng Ngãi, Việt Nam</p>
            <div className="pt-2">
              <a 
                href="tel:0834035859" 
                className="inline-flex items-center gap-1.5 bg-[#00357f] text-white text-xs font-bold px-4 py-2.5 rounded hover:bg-[#004aad] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" /> Call: 0834 03 58 59
              </a>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 py-4 border-t border-[#c3c6d5]/20 text-center text-[10px] text-[#737784] font-medium">
          © 2026 A FIVE HOME CARE. Professional Home Services in Binh Son, Quang Ngai. Designed for Professional Services. All Rights Reserved.
        </div>
      </footer>

      {/* Floating Emergency Widget Button FAB */}
      <div className="fixed md:bottom-6 bottom-24 right-6 z-40 flex flex-col items-end gap-2 group">
        <div className="bg-white border border-[#c3c6d5]/50 px-4 py-2 rounded-lg shadow-xl hidden group-hover:block animate-bounce text-right">
          <p className="text-xs font-bold text-[#00357f]">Cần hỗ trợ sửa khẩn cấp?</p>
          <p className="text-[10px] text-[#fd8b00] font-bold">Thợ trực chiến sẵn sàng 24/7</p>
        </div>
        <a
          href="tel:0834035859"
          className="w-14 h-14 rounded-full bg-[#fd8b00] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform hover:bg-[#fd8b00]/90 border-2 border-white"
        >
          <Flame className="w-7 h-7 stroke-[2.5]" />
        </a>
      </div>

      {/* Reviews Modal */}
      <AnimatePresence>
        {selectedReviewsTech && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReviewsTech(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-[#c3c6d5]/40 z-10 flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="p-6 border-b border-[#c3c6d5]/20 flex items-start justify-between bg-gradient-to-r from-[#00357f]/5 to-transparent">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#00357f] relative flex-shrink-0">
                    <Image
                      src={selectedReviewsTech.image}
                      alt={selectedReviewsTech.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#1a1c1e]">{selectedReviewsTech.name}</h3>
                    <p className="text-xs text-[#737784] font-medium">{selectedReviewsTech.role}</p>
                    <div className="flex items-center text-[#fd8b00] gap-1 mt-1">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.round(selectedReviewsTech.rating) ? 'fill-current' : 'opacity-30'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-extrabold text-[#1a1c1e] ml-1">{selectedReviewsTech.rating}</span>
                      <span className="text-[10px] text-[#737784] font-normal">({selectedReviewsTech.reviews} đánh giá)</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedReviewsTech(null)}
                  className="p-1 rounded-full hover:bg-slate-100 text-[#737784] hover:text-[#1a1c1e] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Reviews List or Feedback Form */}
              {!isWritingReview ? (
                <div className="p-6 overflow-y-auto space-y-6 flex-grow max-h-[50vh]">
                  <h4 className="text-xs font-extrabold text-[#00357f] uppercase tracking-wider mb-4">
                    Đánh giá chi tiết từ khách hàng ({selectedReviewsTech.detailedReviews.length})
                  </h4>
                  
                  {selectedReviewsTech.detailedReviews.length === 0 ? (
                    <p className="text-xs text-slate-500 text-center py-6">Kỹ thuật viên này chưa có đánh giá chi tiết.</p>
                  ) : (
                    <div className="space-y-4">
                      {selectedReviewsTech.detailedReviews.map((rev) => (
                        <div key={rev.id} className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="font-bold text-xs text-[#1a1c1e] block">{rev.reviewerName}</span>
                              <span className="text-[10px] text-[#737784]">{rev.date}</span>
                            </div>
                            <div className="flex text-[#fd8b00]">
                              {[1, 2, 3, 4, 5].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'opacity-30'}`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-[#434653] leading-relaxed italic">
                            &ldquo;{rev.comment}&rdquo;
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-6 overflow-y-auto space-y-4 flex-grow max-h-[50vh]">
                  {reviewSuccess ? (
                    <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-100"
                      >
                        <CheckCircle2 className="w-6 h-6" />
                      </motion.div>
                      <div>
                        <h4 className="font-bold text-base text-[#1a1c1e]">Gửi đánh giá thành công!</h4>
                        <p className="text-xs text-[#737784] mt-1">Cảm ơn bạn đã đóng góp phản hồi quý giá giúp A Five nâng cao chất lượng dịch vụ.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <h4 className="text-xs font-extrabold text-[#00357f] uppercase tracking-wider">
                        Chia sẻ phản hồi về kỹ thuật viên
                      </h4>
                      
                      <div className="space-y-1">
                        <label className="block text-[11px] font-bold text-[#434653] uppercase tracking-wider">Tên của bạn</label>
                        <input
                          type="text"
                          value={newReviewForm.reviewerName}
                          onChange={(e) => setNewReviewForm({ ...newReviewForm, reviewerName: e.target.value })}
                          className="w-full text-xs px-3 py-2 border border-[#c3c6d5] rounded-lg focus:outline-none focus:border-[#00357f]"
                          placeholder="Nhập tên của bạn"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[11px] font-bold text-[#434653] uppercase tracking-wider">Đánh giá chất lượng</label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewReviewForm({ ...newReviewForm, rating: star })}
                              className="p-1 hover:scale-110 transition-transform cursor-pointer"
                            >
                              <Star
                                className={`w-6 h-6 ${
                                  star <= newReviewForm.rating ? 'text-[#fd8b00] fill-current' : 'text-slate-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[11px] font-bold text-[#434653] uppercase tracking-wider">Nhận xét chi tiết</label>
                        <textarea
                          rows={3}
                          value={newReviewForm.comment}
                          onChange={(e) => setNewReviewForm({ ...newReviewForm, comment: e.target.value })}
                          className="w-full text-xs px-3 py-2 border border-[#c3c6d5] rounded-lg focus:outline-none focus:border-[#00357f] resize-none"
                          placeholder="Chia sẻ trải nghiệm của bạn về thợ (VD: Đúng hẹn, tay nghề tốt, nhiệt tình...)"
                        />
                      </div>

                      {reviewError && (
                        <p className="text-[11px] text-rose-600 font-medium">{reviewError}</p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Footer */}
              <div className="p-4 bg-slate-50 border-t border-[#c3c6d5]/20 flex justify-between items-center">
                {!isWritingReview ? (
                  <>
                    <button
                      onClick={() => {
                        setIsWritingReview(true);
                        setReviewSuccess(false);
                        setReviewError('');
                      }}
                      className="border border-[#00357f] text-[#00357f] hover:bg-[#00357f]/5 text-xs font-bold py-2.5 px-4 rounded transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Chia sẻ phản hồi
                    </button>
                    <button
                      onClick={() => setSelectedReviewsTech(null)}
                      className="bg-slate-200 text-[#434653] hover:bg-slate-300 text-xs font-bold py-2.5 px-6 rounded transition-colors cursor-pointer"
                    >
                      Đóng
                    </button>
                  </>
                ) : (
                  <>
                    {reviewSuccess ? (
                      <div className="w-full text-center text-xs text-[#737784] py-1 font-medium italic">
                        Đang quay lại danh sách đánh giá...
                      </div>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setIsWritingReview(false);
                            setReviewError('');
                          }}
                          className="border border-slate-300 text-slate-500 hover:bg-slate-100 text-xs font-bold py-2.5 px-4 rounded transition-colors cursor-pointer"
                        >
                          Hủy bỏ
                        </button>
                        <button
                          onClick={() => handleAddReview(selectedReviewsTech.name)}
                          className="bg-[#00357f] text-white text-xs font-bold py-2.5 px-6 rounded hover:bg-[#004aad] transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          Gửi đánh giá
                        </button>
                      </>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Real-time Route Modal */}
      <AnimatePresence>
        {isRouteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsRouteModalOpen(false);
                setIsRoutePlaying(false);
              }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden border border-[#c3c6d5]/40 z-10 flex flex-col max-h-[95vh]"
            >
              {/* Header */}
              <div className="p-5 border-b border-[#c3c6d5]/20 flex items-start justify-between bg-gradient-to-r from-[#00357f]/5 to-transparent">
                <div>
                  <h3 className="font-bold text-lg text-[#00357f] flex items-center gap-2">
                    <Navigation className="w-5 h-5 text-[#fd8b00] animate-bounce-subtle" />
                    Bản Đồ Hành Trình Trực Tuyến
                  </h3>
                  <p className="text-xs text-[#737784] font-medium mt-1">
                    Theo dõi trực tiếp lộ trình di chuyển của kỹ thuật viên Nguyễn Quốc Tuấn (Mã đơn: AF-2026-000125)
                  </p>
                </div>

                <button
                  onClick={() => {
                    setIsRouteModalOpen(false);
                    setIsRoutePlaying(false);
                  }}
                  className="p-1 rounded-full hover:bg-slate-100 text-[#737784] hover:text-[#1a1c1e] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Map + Control Body */}
              <div className="flex-grow overflow-y-auto p-5 space-y-5">
                
                {/* SVG Mock Interactive Map */}
                <div className="relative w-full aspect-[16/9] bg-slate-50 rounded-xl overflow-hidden border border-[#c3c6d5]/30 shadow-inner">
                  
                  {/* Grid Lines Pattern Background */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00357f 1px, transparent 1px)', backgroundSize: '16px 16px' }} />

                  {/* SVG Content */}
                  <svg viewBox="0 0 500 280" className="w-full h-full">
                    {/* Background Grid Roads */}
                    <line x1="50" y1="0" x2="50" y2="280" stroke="#e2e8f0" strokeWidth="4" />
                    <line x1="150" y1="0" x2="150" y2="280" stroke="#e2e8f0" strokeWidth="4" />
                    <line x1="250" y1="0" x2="250" y2="280" stroke="#e2e8f0" strokeWidth="4" />
                    <line x1="350" y1="0" x2="350" y2="280" stroke="#e2e8f0" strokeWidth="4" />
                    <line x1="450" y1="0" x2="450" y2="280" stroke="#e2e8f0" strokeWidth="4" />
                    <line x1="0" y1="60" x2="500" y2="60" stroke="#e2e8f0" strokeWidth="4" />
                    <line x1="0" y1="140" x2="500" y2="140" stroke="#e2e8f0" strokeWidth="4" />
                    <line x1="0" y1="220" x2="500" y2="220" stroke="#e2e8f0" strokeWidth="4" />

                    {/* Sông Trà Khúc Ribbon */}
                    <path
                      d="M -10 100 Q 150 160 300 110 T 510 130"
                      fill="none"
                      stroke="#bde0fe"
                      strokeWidth="22"
                      strokeLinecap="round"
                      opacity="0.8"
                    />
                    <text x="240" y="145" fill="#0077b6" fontSize="9" fontWeight="bold" className="italic select-none opacity-50 font-sans">Sông Trà Khúc</text>

                    {/* Parks & Green zones */}
                    <rect x="180" y="20" width="90" height="40" rx="8" fill="#d8f3dc" opacity="0.8" />
                    <text x="195" y="44" fill="#2d6a4f" fontSize="8" fontWeight="bold" className="select-none opacity-60 font-sans">Công viên Ba Tơ</text>

                    <rect x="30" y="235" width="80" height="35" rx="8" fill="#d8f3dc" opacity="0.8" />
                    <text x="40" y="256" fill="#2d6a4f" fontSize="8" fontWeight="bold" className="select-none opacity-60 font-sans">Quảng trường</text>

                    {/* Landmark: Chợ Quảng Ngãi */}
                    <circle cx="330" cy="190" r="14" fill="#fee4e2" opacity="0.9" />
                    <circle cx="330" cy="190" r="4" fill="#d92d20" />
                    <text x="310" y="214" fill="#b91c1c" fontSize="8" fontWeight="bold" className="font-sans opacity-75">Chợ Quảng Ngãi</text>

                    {/* FULL ROUTE PATH (Dotted base) */}
                    <path
                      d={ROUTE_CHECKPOINTS.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')}
                      fill="none"
                      stroke="#cbd5e1"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d={ROUTE_CHECKPOINTS.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="4 4"
                    />

                    {/* COMPLETED ROUTE PATH (Solid Colored Trace) */}
                    {routeProgress > 0 && (
                      <path
                        d={(() => {
                          const currentPos = getInterpolatedPos(routeProgress);
                          const totalPoints = ROUTE_CHECKPOINTS.length;
                          const index = (routeProgress / 100) * (totalPoints - 1);
                          const baseIndex = Math.floor(index);
                          const pts = ROUTE_CHECKPOINTS.slice(0, baseIndex + 1);
                          const dStr = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                          return `${dStr} L ${currentPos.x} ${currentPos.y}`;
                        })()}
                        fill="none"
                        stroke="#00357f"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-all duration-100"
                      />
                    )}

                    {/* Start Node: Trạm A Five */}
                    <circle cx={ROUTE_CHECKPOINTS[0].x} cy={ROUTE_CHECKPOINTS[0].y} r="10" fill="#00357f" className="opacity-20" />
                    <circle cx={ROUTE_CHECKPOINTS[0].x} cy={ROUTE_CHECKPOINTS[0].y} r="5" fill="#00357f" />
                    <text x="15" y="212" fill="#00357f" fontSize="8" fontWeight="extrabold" className="font-sans">Trạm A Five</text>

                    {/* End Node: Nhà Khách hàng (123 Trần Hưng Đạo) */}
                    <g transform={`translate(${ROUTE_CHECKPOINTS[ROUTE_CHECKPOINTS.length - 1].x}, ${ROUTE_CHECKPOINTS[ROUTE_CHECKPOINTS.length - 1].y})`}>
                      <circle cx="0" cy="0" r="12" fill="#fd8b00" className="animate-ping opacity-25" style={{ animationDuration: '2s' }} />
                      <circle cx="0" cy="0" r="8" fill="#fd8b00" className="opacity-30" />
                      <path d="M-4 -8 L4 -8 L0 -1 L-4 -8 Z" fill="#fd8b00" />
                      <circle cx="0" cy="-8" r="4" fill="#fd8b00" />
                    </g>
                    <text x="390" y="112" fill="#d97706" fontSize="8" fontWeight="extrabold" className="font-sans">Nhà khách hàng</text>

                    {/* Moving Technician Avatar Node */}
                    {(() => {
                      const currentPos = getInterpolatedPos(routeProgress);
                      return (
                        <g transform={`translate(${currentPos.x}, ${currentPos.y})`} className="transition-all duration-100">
                          {/* Pulsing indicator ring */}
                          <circle cx="0" cy="0" r="16" fill="#005c2d" className="animate-ping opacity-20" style={{ animationDuration: '1.5s' }} />
                          <circle cx="0" cy="0" r="10" fill="#005c2d" className="shadow-lg" />
                          {/* Inner icon direction dot */}
                          <circle cx="0" cy="0" r="4" fill="#ffffff" />
                        </g>
                      );
                    })()}
                  </svg>

                  {/* Overlaying Floating Compass Speedometer HUD */}
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm border border-[#c3c6d5]/30 px-3 py-2 rounded-xl shadow-md flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#00357f]/5 flex items-center justify-center border border-[#00357f]/10 text-[#00357f]">
                      <Compass className={`w-5 h-5 ${isRoutePlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
                    </div>
                    <div>
                      <span className="text-[9px] text-[#737784] font-bold uppercase block leading-none">TỐC ĐỘ THỜ</span>
                      <span className="text-base font-extrabold text-[#1a1c1e] font-mono leading-none">
                        {getSpeed(routeProgress)} <span className="text-xs font-normal">km/h</span>
                      </span>
                    </div>
                  </div>

                  {/* Destination Reach Badge */}
                  {routeProgress >= 100 && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white p-5 rounded-xl border border-[#c3c6d5]/30 text-center space-y-3 max-w-xs shadow-2xl mx-4"
                      >
                        <div className="w-12 h-12 bg-[#005c2d]/10 rounded-full flex items-center justify-center mx-auto text-[#005c2d]">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-bold text-sm text-[#1a1c1e]">Đã đến địa điểm!</h4>
                          <p className="text-xs text-[#737784] font-light">Kỹ thuật viên Nguyễn Quốc Tuấn đã có mặt tại 123 Trần Hưng Đạo để bắt đầu công việc.</p>
                        </div>
                        <button
                          onClick={() => {
                            setRouteProgress(0);
                            setIsRoutePlaying(true);
                          }}
                          className="w-full bg-[#00357f] hover:bg-[#004aad] text-white text-xs font-bold py-2 rounded-lg transition-colors cursor-pointer"
                        >
                          Chạy lại hành trình
                        </button>
                      </motion.div>
                    </div>
                  )}
                </div>

                {/* Telemetry Indicator HUD Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-[#f9f9fc] border border-[#c3c6d5]/20 rounded-xl p-3 space-y-1">
                    <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-wider block">Thời gian ước tính (ETA)</span>
                    <p className="text-lg font-black text-[#00357f] font-mono">
                      {(() => {
                        const { minutes, seconds } = getETA(routeProgress);
                        return `${minutes} ph ${seconds.toString().padStart(2, '0')} s`;
                      })()}
                    </p>
                  </div>

                  <div className="bg-[#f9f9fc] border border-[#c3c6d5]/20 rounded-xl p-3 space-y-1">
                    <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-wider block">Khoảng cách còn lại</span>
                    <p className="text-lg font-black text-[#00357f] font-mono">
                      {getDistance(routeProgress)} <span className="text-xs font-normal">km</span>
                    </p>
                  </div>

                  <div className="bg-[#f9f9fc] border border-[#c3c6d5]/20 rounded-xl p-3 space-y-1">
                    <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-wider block">Đường hiện tại</span>
                    <p className="text-xs font-bold text-[#1a1c1e] truncate" title={getInterpolatedPos(routeProgress).road}>
                      {getInterpolatedPos(routeProgress).road}
                    </p>
                  </div>

                  <div className="bg-[#f9f9fc] border border-[#c3c6d5]/20 rounded-xl p-3 space-y-1">
                    <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-wider block">Tình trạng giao thông</span>
                    <div className="text-xs font-bold flex items-center gap-1.5 mt-0.5">
                      {routeProgress < 20 && <><span className="w-2 h-2 rounded-full bg-[#005c2d]"></span> <span className="text-[#005c2d]">Thông thoáng</span></>}
                      {routeProgress >= 20 && routeProgress < 50 && <><span className="w-2 h-2 rounded-full bg-[#fd8b00]"></span> <span className="text-[#fd8b00]">Mật độ trung bình</span></>}
                      {routeProgress >= 50 && routeProgress < 85 && <><span className="w-2 h-2 rounded-full bg-[#00357f]"></span> <span className="text-[#00357f]">Rất thông thoáng</span></>}
                      {routeProgress >= 85 && <><span className="w-2 h-2 rounded-full bg-[#d92d20]"></span> <span className="text-[#d92d20]">Ùn ứ nhẹ tại hẻm</span></>}
                    </div>
                  </div>
                </div>

                {/* Simulation Control Console */}
                <div className="bg-[#f9f9fc] border border-[#c3c6d5]/20 rounded-xl p-4 space-y-4">
                  
                  {/* Slider & scrubbing */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-[#00357f] uppercase tracking-wider">Kéo thả để dò tìm vị trí (Scrubbing)</span>
                      <span className="text-xs font-bold font-mono text-[#737784]">{Math.round(routeProgress)}% hành trình</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="0.1"
                        value={routeProgress}
                        onChange={(e) => {
                          setRouteProgress(parseFloat(e.target.value));
                          setIsRoutePlaying(false); // pause play when dragging
                        }}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#00357f] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Buttons line */}
                  <div className="flex flex-wrap justify-between items-center gap-3 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setIsRoutePlaying(!isRoutePlaying)}
                        className={`text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${
                          isRoutePlaying 
                            ? 'bg-[#fd8b00] hover:bg-[#d97706] text-white border border-[#fd8b00]' 
                            : 'bg-[#00357f] hover:bg-[#004aad] text-white border border-[#00357f]'
                        }`}
                      >
                        {isRoutePlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5" /> Tạm dừng di chuyển
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" /> Tiếp tục di chuyển
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => {
                          setRouteProgress(0);
                          setIsRoutePlaying(false);
                        }}
                        className="bg-white hover:bg-slate-50 border border-[#c3c6d5]/40 text-[#434653] text-xs font-bold py-2 px-3 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Đặt lại (0%)
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setRouteProgress(0);
                          setIsRoutePlaying(true);
                        }}
                        className="bg-[#00357f]/5 hover:bg-[#00357f]/10 text-[#00357f] border border-[#00357f]/10 text-xs font-bold py-2 px-3 rounded-lg transition-all cursor-pointer"
                      >
                        Khởi hành
                      </button>
                      <button
                        onClick={() => {
                          setRouteProgress(100);
                          setIsRoutePlaying(false);
                        }}
                        className="bg-[#005c2d]/5 hover:bg-[#005c2d]/10 text-[#005c2d] border border-[#005c2d]/10 text-xs font-bold py-2 px-3 rounded-lg transition-all cursor-pointer"
                      >
                        Đến nơi
                      </button>
                    </div>
                  </div>

                </div>

                {/* Milestone Checklist */}
                <div className="space-y-2">
                  <span className="text-[10px] text-[#737784] font-extrabold uppercase tracking-widest block">CÁC MỐC LỘ TRÌNH</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
                    {[
                      { name: "Khởi hành", progress: 0, road: "Trạm A Five" },
                      { name: "Qua sông", progress: 25, road: "Cầu Trà Khúc" },
                      { name: "Sắp đến", progress: 65, road: "P. Phan Đình Phùng" },
                      { name: "Đến nơi", progress: 100, road: "Trần Hưng Đạo" }
                    ].map((milestone, idx) => {
                      const isActive = routeProgress >= milestone.progress && (idx === 3 || routeProgress < [25, 65, 100][idx]);
                      const isCompleted = routeProgress >= milestone.progress;
                      return (
                        <div
                          key={idx}
                          onClick={() => {
                            setRouteProgress(milestone.progress);
                            setIsRoutePlaying(false);
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-16 ${
                            isActive 
                              ? 'bg-[#00357f]/5 border-[#00357f]/40 ring-1 ring-[#00357f]/40' 
                              : isCompleted
                                ? 'bg-emerald-50/50 border-emerald-200 text-[#434653]'
                                : 'bg-white border-slate-200 text-slate-400'
                          }`}
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className={`text-[9px] font-extrabold uppercase tracking-wider ${isActive ? 'text-[#00357f]' : isCompleted ? 'text-[#005c2d]' : 'text-slate-400'}`}>
                              {milestone.name}
                            </span>
                            <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#00357f] animate-pulse' : isCompleted ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                          </div>
                          <span className={`text-xs font-bold truncate ${isActive ? 'text-[#00357f]' : 'text-[#1a1c1e]'}`}>
                            {milestone.road}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Footer */}
              <div className="p-4 bg-slate-50 border-t border-[#c3c6d5]/20 flex justify-end items-center">
                <button
                  onClick={() => {
                    setIsRouteModalOpen(false);
                    setIsRoutePlaying(false);
                  }}
                  className="bg-[#00357f] text-white hover:bg-[#004aad] text-xs font-bold py-2.5 px-6 rounded-xl transition-colors cursor-pointer shadow-md"
                >
                  Đóng Bản Đồ
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Live Toast Notifications */}
      <div className="fixed top-24 right-6 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none">
        <AnimatePresence>
          {toastNotifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.9 }}
              className="pointer-events-auto w-full bg-white border border-[#c3c6d5]/30 rounded-xl shadow-2xl p-4 flex gap-3 relative overflow-hidden"
              style={{
                borderLeftWidth: '4px',
                borderLeftColor: 
                  notif.type === 'arrival' ? '#fd8b00' : 
                  notif.type === 'completion' ? '#005c2d' : 
                  notif.type === 'system' ? '#005c2d' : '#00357f'
              }}
            >
              <div className="flex-shrink-0 mt-0.5">
                {notif.type === 'arrival' && <Truck className="w-5 h-5 text-[#fd8b00]" />}
                {notif.type === 'completion' && <CheckCircle2 className="w-5 h-5 text-[#005c2d]" />}
                {notif.type === 'system' && <ShieldCheck className="w-5 h-5 text-[#005c2d]" />}
                {notif.type === 'info' && <Bell className="w-5 h-5 text-[#00357f]" />}
              </div>
              <div className="flex-grow space-y-1 pr-4">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-xs text-[#1a1c1e]">{notif.title}</h4>
                  <span className="text-[9px] text-[#737784] font-medium font-mono">{notif.timestamp}</span>
                </div>
                <p className="text-[11px] text-[#434653] font-light leading-relaxed">{notif.message}</p>
              </div>
              <button
                onClick={() => setToastNotifications(prev => prev.filter(n => n.id !== notif.id))}
                className="absolute top-3 right-3 p-0.5 rounded hover:bg-slate-100 text-[#737784] hover:text-[#1a1c1e] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-[#c3c6d5]/30 pb-safe shadow-[0_-8px_30px_rgba(0,0,0,0.08)] rounded-t-2xl">
        <div className="grid grid-cols-5 h-16 items-center px-2">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="relative flex flex-col items-center justify-center h-full w-full py-1 group select-none cursor-pointer"
              >
                <div className="relative flex items-center justify-center py-1 px-3.5 rounded-full transition-colors duration-200">
                  {/* Active background pill with smooth layout transition */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        layoutId="activeMobileTabBackground"
                        className="absolute inset-0 bg-[#00357f]/8 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      />
                    )}
                  </AnimatePresence>
                  
                  {/* Icon */}
                  <motion.div
                    animate={{ scale: isActive ? 1.15 : 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                    className={`relative z-10 ${isActive ? 'text-[#00357f]' : 'text-[#737784] group-hover:text-[#434653]'}`}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                </div>
                
                {/* Text Label */}
                <span className={`text-[10px] font-bold mt-1 tracking-tight transition-all relative z-10 ${isActive ? 'text-[#00357f] font-extrabold' : 'text-[#737784] font-medium'}`}>
                  {item.label}
                </span>

                {/* Animated active dot indicator */}
                {isActive && (
                  <motion.span
                    layoutId="activeMobileTabDot"
                    className="absolute bottom-1 w-1 h-1 rounded-full bg-[#fd8b00]"
                    transition={{ type: 'spring', stiffness: 320, damping: 25 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
