import React, { useState } from 'react';
import { 
  Play, 
  Lock, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  BookOpen, 
  Video, 
  ShieldCheck,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Academy() {
  const { user, setAuthModalOpen, setActiveAuthTab } = useAuth();
  const [selectedVideo, setSelectedVideo] = useState(null);

  const lessons = [
    {
      id: 1,
      title: '1. A-dan Z-yə eBay Dropshipping və Mağaza Quraşdırılması',
      duration: '18:45',
      category: 'Mağaza Quraşdırılması',
      isPremium: false,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'eBay satıcı hesabının düzgün konfiqurasiyası və suspend önləyici parametr tənzimləmələri.'
    },
    {
      id: 2,
      title: '2. Amazon-dan Qazanc Gətirən Məhsulların Tapılması',
      duration: '24:10',
      category: 'Məhsul Axtarışı',
      isPremium: false,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'High-Demand / Low-Competition e-ticarət məhsullarının aşkarlanması.'
    },
    {
      id: 3,
      title: '3. eBay VERO Brend Təhlükəsizliyi və Qara Siyahı Qorunması',
      duration: '15:30',
      category: 'Təhlükəsizlik',
      isPremium: true,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Müəllif hüququ xəbərdarlıqlarından yayınmaq və Supabase VERO qara siyahısından istifadə.'
    },
    {
      id: 4,
      title: '4. Amazon TBA İzləmə Kodlarının BlueCare Express-ə Konvertasiyası',
      duration: '12:15',
      category: 'Logistika',
      isPremium: true,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'TBA suspend-lərinin qarşısını alan karqo masking alqoritmi.'
    },
    {
      id: 5,
      title: '5. 3PL ABŞ Anbar & Tax-Free Lokasiya Problemlərinin Həlli',
      duration: '22:40',
      category: 'Anbar & Lokasiya',
      isPremium: true,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'ABŞ vergisiz (Delaware/Oregon) 3PL anbar ünvanlarının normallaşdırılması.'
    },
    {
      id: 6,
      title: '6. 15 Dəqiqəyə Shopify Liquid Mağaza Yaradılması və ZIP İdxalı',
      duration: '19:50',
      category: 'Shopify Builder',
      isPremium: true,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Okai.co AI Builder vasitəsilə 4 saatlıq mağaza qurma işini 15 dəqiqəyə endirmək.'
    },
    {
      id: 7,
      title: '7. Meta Ads (Facebook & Instagram) Kampaniyalarının Scaling Olunması',
      duration: '31:20',
      category: 'Meta Ads',
      isPremium: true,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'ROAS > 3.5x verən UGC video kreativləri və CBO büdcə scaling qaydaları.'
    },
    {
      id: 8,
      title: '8. Retargeting Funnel: Səbətə Əlavə Edənləri Satışa Çevirmək',
      duration: '16:05',
      category: 'Meta Ads',
      isPremium: true,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: '70% Cold, 20% Warm, 10% Hot audience bölüşdürülməsi.'
    },
    {
      id: 9,
      title: '9. Multi-Platform Qiymətləndirmə və Net Mənfəət Marşasının Artırılması',
      duration: '14:30',
      category: 'Qiymətləndirmə',
      isPremium: true,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Walmart, Amazon və AliExpress qiymət fərqlərindən maksimum xalis gəlir.'
    },
    {
      id: 10,
      title: '10. Avtomatlaşdırılmış Mərkəzi Stok Sinxronizasiyası',
      duration: '20:12',
      category: 'Avtomatlaşdırma',
      isPremium: true,
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Shopify və eBay stoklarının vahid mərkəzdən avto-guard rejimində idarəsi.'
    }
  ];

  const handleLessonClick = (lesson) => {
    if (lesson.isPremium && user?.plan_tier !== 'premium') {
      setActiveAuthTab('upgrade');
      setAuthModalOpen(true);
      return;
    }
    setSelectedVideo(lesson);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold border border-purple-500/20 mb-2">
            <Video className="w-3.5 h-3.5" />
            <span>Okai.co E-Commerce Academy</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            10 Videolu E-Ticarət & Masterclass Təlim Dərsləri
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            eBay dropshipping, VERO qorunması, Amazon sourcing, Meta Ads scaling və Shopify Liquid mağaza qurulması üzrə peşəkar təlimləri izləyin.
          </p>
        </div>

        {user?.plan_tier !== 'premium' && (
          <button
            onClick={() => {
              setActiveAuthTab('upgrade');
              setAuthModalOpen(true);
            }}
            className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold rounded-2xl shadow-lg shadow-purple-600/30 transition-all flex items-center space-x-2 shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Premium Dərsləri Aç ($79 VIP)</span>
          </button>
        )}
      </div>

      {/* Video Grid (10 Lessons) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => {
          const isLocked = lesson.isPremium && user?.plan_tier !== 'premium';
          return (
            <div
              key={lesson.id}
              onClick={() => handleLessonClick(lesson)}
              className={`glass-card rounded-3xl overflow-hidden border cursor-pointer group transition-all ${
                isLocked ? 'border-amber-500/20 opacity-90' : 'border-slate-200 dark:border-slate-800 hover:border-indigo-500'
              }`}
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />

                {isLocked ? (
                  <div className="z-10 text-center space-y-1.5 p-4">
                    <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto shadow-lg">
                      <Lock className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-extrabold text-amber-400">Premium VIP Dərs</span>
                  </div>
                ) : (
                  <div className="z-10 w-12 h-12 rounded-2xl bg-indigo-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-all">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                )}

                <span className="absolute bottom-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-950/80 text-slate-300 font-mono">
                  {lesson.duration}
                </span>
                <span className="absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {lesson.category}
                </span>
              </div>

              {/* Lesson Info */}
              <div className="p-5 space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white line-clamp-2">
                  {lesson.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {lesson.description}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs">
                  {isLocked ? (
                    <span className="text-amber-500 font-bold flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" /> VIP Keçid Lazımdır
                    </span>
                  ) : (
                    <span className="text-emerald-500 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> İzləməyə Hazır
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl glass-panel p-6 rounded-3xl space-y-4 border border-indigo-500/30">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white truncate pr-6">{selectedVideo.title}</h3>
              <button onClick={() => setSelectedVideo(null)} className="p-2 text-slate-400 hover:text-white rounded-full bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
              <iframe
                src={selectedVideo.videoUrl}
                title={selectedVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-xs text-slate-300">{selectedVideo.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
