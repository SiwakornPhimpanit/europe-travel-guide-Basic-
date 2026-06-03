import { useEffect, useMemo, useState } from 'react';
import { Compass, ExternalLink, MapPin, Plus, Search, Trash2 } from 'lucide-react';
import { seedAttractions } from './data/seedAttractions';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import type { Attraction, AttractionForm } from './types';

const emptyForm: AttractionForm = {
  name: '',
  country: '',
  city: '',
  category: 'แลนด์มาร์ก',
  description: '',
  image_url: '',
  latitude: 48.8584,
  longitude: 2.2945
};

function App() {
  const [attractions, setAttractions] = useState<Attraction[]>(seedAttractions);
  const [selectedId, setSelectedId] = useState(seedAttractions[0].id);
  const [form, setForm] = useState<AttractionForm>(emptyForm);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('กำลังใช้ข้อมูลตัวอย่าง');

  useEffect(() => {
    const client = supabase;
    if (!client) return;

    const loadAttractions = async () => {
      const { data, error } = await client
        .from('attractions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setStatus(`เชื่อมต่อ Supabase ไม่สำเร็จ: ${error.message}`);
        return;
      }

      if (data.length > 0) {
        setAttractions(data);
        setSelectedId(data[0].id);
        setStatus('เชื่อมต่อ Supabase แล้ว');
      } else {
        setStatus('เชื่อมต่อ Supabase แล้ว แต่ยังไม่มีข้อมูลในตาราง');
      }
    };

    void loadAttractions();
  }, []);

  const filteredAttractions = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return attractions;

    return attractions.filter((item) =>
      [item.name, item.country, item.city, item.category].some((field) =>
        field.toLowerCase().includes(value)
      )
    );
  }, [attractions, query]);

  const selectedAttraction =
    attractions.find((item) => item.id === selectedId) ?? filteredAttractions[0] ?? attractions[0];

  const categories = useMemo(
    () => Array.from(new Set(attractions.map((item) => item.category))).sort(),
    [attractions]
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const client = supabase;

    const nextAttraction: Attraction = {
      ...form,
      id: crypto.randomUUID(),
      image_url:
        form.image_url ||
        'https://images.unsplash.com/photo-1491557345352-5929e343eb89?auto=format&fit=crop&w=1200&q=80'
    };

    if (client) {
      const { data, error } = await client
        .from('attractions')
        .insert(nextAttraction)
        .select()
        .single();

      if (error) {
        setStatus(`เพิ่มข้อมูลไม่สำเร็จ: ${error.message}`);
        return;
      }

      setAttractions((current) => [data, ...current]);
      setSelectedId(data.id);
      setStatus('เพิ่มข้อมูลใน Supabase แล้ว');
    } else {
      setAttractions((current) => [nextAttraction, ...current]);
      setSelectedId(nextAttraction.id);
      setStatus('เพิ่มข้อมูลในหน่วยความจำชั่วคราว');
    }

    setForm(emptyForm);
  };

  const handleDelete = async (id: string) => {
    const client = supabase;
    if (client && isSupabaseConfigured) {
      const { error } = await client.from('attractions').delete().eq('id', id);
      if (error) {
        setStatus(`ลบข้อมูลไม่สำเร็จ: ${error.message}`);
        return;
      }
      setStatus('ลบข้อมูลจาก Supabase แล้ว');
    } else {
      setStatus('ลบข้อมูลจากหน้าจอแล้ว');
    }

    setAttractions((current) => current.filter((item) => item.id !== id));
    if (selectedId === id) {
      const nextSelected = attractions.find((item) => item.id !== id);
      setSelectedId(nextSelected?.id ?? '');
    }
  };

  const mapUrl = selectedAttraction
    ? `https://www.google.com/maps?q=${selectedAttraction.latitude},${selectedAttraction.longitude}&z=13&output=embed`
    : 'https://www.google.com/maps?q=Europe&z=4&output=embed';

  const externalMapUrl = selectedAttraction
    ? `https://www.google.com/maps/search/?api=1&query=${selectedAttraction.latitude},${selectedAttraction.longitude}`
    : 'https://www.google.com/maps/search/?api=1&query=Europe';

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow"><Compass size={18} /> Europe Travel Guide</p>
          <h1>แนะนำสถานที่ท่องเที่ยวต่างประเทศในทวีปยุโรป</h1>
          <p>
            ค้นหา เพิ่ม และลบข้อมูลสถานที่ พร้อมดูตำแหน่งจริงผ่าน Google Maps
            เหมาะสำหรับทำโปรเจกต์ HTML, CSS, JavaScript, TypeScript, Node.js, React และ Supabase
          </p>
          <div className="status-line">{status}</div>
        </div>
      </section>

      <section className="workspace">
        <aside className="panel place-list" aria-label="รายการสถานที่">
          <div className="panel-heading">
            <h2>สถานที่ทั้งหมด</h2>
            <span>{filteredAttractions.length} รายการ</span>
          </div>
          <label className="search-box">
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ค้นหาประเทศ เมือง หรือประเภท"
            />
          </label>

          <div className="cards">
            {filteredAttractions.map((item) => (
              <article
                className={`place-card ${item.id === selectedAttraction?.id ? 'active' : ''}`}
                key={item.id}
              >
                <button type="button" onClick={() => setSelectedId(item.id)}>
                  <img src={item.image_url} alt={item.name} />
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.city}, {item.country}</small>
                  </span>
                </button>
                <button
                  className="icon-button danger"
                  type="button"
                  aria-label={`ลบ ${item.name}`}
                  title={`ลบ ${item.name}`}
                  onClick={() => void handleDelete(item.id)}
                >
                  <Trash2 size={18} />
                </button>
              </article>
            ))}
          </div>
        </aside>

        <section className="detail-area">
          {selectedAttraction && (
            <article className="feature">
              <img src={selectedAttraction.image_url} alt={selectedAttraction.name} />
              <div>
                <span className="tag">{selectedAttraction.category}</span>
                <h2>{selectedAttraction.name}</h2>
                <p className="location"><MapPin size={18} /> {selectedAttraction.city}, {selectedAttraction.country}</p>
                <p>{selectedAttraction.description}</p>
                <a href={externalMapUrl} target="_blank" rel="noreferrer">
                  เปิดใน Google Maps <ExternalLink size={16} />
                </a>
              </div>
            </article>
          )}

          <div className="map-frame">
            <iframe title="Google Map Europe attraction" src={mapUrl} loading="lazy" />
          </div>
        </section>

        <aside className="panel form-panel">
          <div className="panel-heading">
            <h2>เพิ่มข้อมูล</h2>
            <Plus size={20} />
          </div>

          <form onSubmit={(event) => void handleSubmit(event)}>
            <label>
              ชื่อสถานที่
              <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </label>
            <label>
              ประเทศ
              <input required value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })} />
            </label>
            <label>
              เมือง
              <input required value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} />
            </label>
            <label>
              ประเภท
              <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
                {[...categories, 'พิพิธภัณฑ์', 'ธรรมชาติ', 'อาหาร', 'ช้อปปิ้ง'].map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </label>
            <label>
              คำอธิบาย
              <textarea required value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
            </label>
            <label>
              รูปภาพ URL
              <input value={form.image_url} onChange={(event) => setForm({ ...form, image_url: event.target.value })} />
            </label>
            <div className="coordinate-grid">
              <label>
                Latitude
                <input required type="number" step="0.0001" value={form.latitude} onChange={(event) => setForm({ ...form, latitude: Number(event.target.value) })} />
              </label>
              <label>
                Longitude
                <input required type="number" step="0.0001" value={form.longitude} onChange={(event) => setForm({ ...form, longitude: Number(event.target.value) })} />
              </label>
            </div>
            <button className="primary-button" type="submit">
              <Plus size={18} /> เพิ่มสถานที่
            </button>
          </form>
        </aside>
      </section>
    </main>
  );
}

export default App;
