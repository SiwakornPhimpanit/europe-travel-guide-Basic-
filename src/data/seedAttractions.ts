import type { Attraction } from '../types';

export const seedAttractions: Attraction[] = [
  {
    id: 'demo-paris',
    name: 'หอไอเฟล',
    country: 'ฝรั่งเศส',
    city: 'ปารีส',
    category: 'แลนด์มาร์ก',
    description: 'สัญลักษณ์ของปารีส เหมาะสำหรับชมวิวเมืองและเดินเล่นริมแม่น้ำแซน',
    image_url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    latitude: 48.8584,
    longitude: 2.2945
  },
  {
    id: 'demo-rome',
    name: 'โคลอสเซียม',
    country: 'อิตาลี',
    city: 'โรม',
    category: 'ประวัติศาสตร์',
    description: 'สนามกีฬาโบราณขนาดใหญ่ที่เล่าเรื่องราวจักรวรรดิโรมันได้อย่างทรงพลัง',
    image_url: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80',
    latitude: 41.8902,
    longitude: 12.4922
  },
  {
    id: 'demo-switzerland',
    name: 'ทะเลสาบลูเซิร์น',
    country: 'สวิตเซอร์แลนด์',
    city: 'ลูเซิร์น',
    category: 'ธรรมชาติ',
    description: 'เมืองริมทะเลสาบที่มีภูเขาและสะพานไม้เก่าแก่ เหมาะกับทริปพักผ่อน',
    image_url: 'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?auto=format&fit=crop&w=1200&q=80',
    latitude: 47.0502,
    longitude: 8.3093
  },
  {
    id: 'demo-barcelona',
    name: 'ซากราดาฟามีเลีย',
    country: 'สเปน',
    city: 'บาร์เซโลนา',
    category: 'ศิลปะและสถาปัตยกรรม',
    description: 'มหาวิหารผลงานของเกาดีที่เต็มไปด้วยรายละเอียดและสีสันจากกระจก',
    image_url: 'https://images.unsplash.com/photo-1583779457094-ab6f519f6d77?auto=format&fit=crop&w=1200&q=80',
    latitude: 41.4036,
    longitude: 2.1744
  }
];
