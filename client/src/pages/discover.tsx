import { 
  Search, 
  Home, 
  Compass, 
  MessageCircle, 
  User, 
  Plus,
  ChevronLeft,
  Filter,
  Star,
  Heart
} from "lucide-react";
import { Link } from "wouter";

import palaceImg from '@assets/stock_images/korean_palace_winter_9e5931cb.jpg';
import beachImg from '@assets/stock_images/winter_sea_beach_66cbd965.jpg';
import perfumeImg from '@assets/stock_images/perfume_making_works_81b7327b.jpg';
import libraryImg from '@assets/stock_images/modern_vinyl_library_04729a47.jpg';
import cafeImg from '@assets/stock_images/cozy_korean_cafe_int_30540cfd.jpg';
import potteryImg from '@assets/stock_images/pottery_ceramic_work_081324e4.jpg';
import galleryImg from '@assets/stock_images/modern_art_gallery_e_6114cef1.jpg';
import parkImg from '@assets/stock_images/han_river_park_seoul_961e6b70.jpg';

const categories = [
  { id: 'all', label: '전체' },
  { id: 'cafe', label: '카페' },
  { id: 'culture', label: '문화' },
  { id: 'outdoor', label: '야외' },
  { id: 'experience', label: '체험' },
  { id: 'food', label: '맛집' },
];

const places = [
  { img: palaceImg, name: "경복궁", loc: "종로구", category: "culture", star: "4.9", count: "3.2k" },
  { img: cafeImg, name: "온도커피", loc: "성수동", category: "cafe", star: "4.8", count: "2.3k" },
  { img: libraryImg, name: "현대카드 뮤직라이브러리", loc: "용산구", category: "culture", star: "5.0", count: "800" },
  { img: perfumeImg, name: "닷노트", loc: "강남구", category: "experience", star: "5.0", count: "1.5k" },
  { img: potteryImg, name: "흙공방", loc: "홍대", category: "experience", star: "4.9", count: "1.1k" },
  { img: galleryImg, name: "아트스페이스", loc: "삼청동", category: "culture", star: "4.7", count: "680" },
  { img: parkImg, name: "망원 한강공원", loc: "마포구", category: "outdoor", star: "4.6", count: "2.8k" },
  { img: beachImg, name: "강릉 경포해변", loc: "강릉시", category: "outdoor", star: "4.8", count: "5.1k" },
];

export default function DiscoverPage() {
  return (
    <div className="flex justify-center bg-[#F8F9FA] min-h-screen font-pretendard">
      <div className="w-full max-w-[430px] min-h-screen bg-white pb-[100px] shadow-2xl relative overflow-x-hidden flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-5 h-[60px] bg-white sticky top-0 z-[100] border-b border-gray-50">
          <Link href="/">
            <ChevronLeft className="w-6 h-6 text-gray-800 cursor-pointer" />
          </Link>
          <h1 className="text-lg font-bold text-gray-900">탐색</h1>
          <Filter className="w-6 h-6 text-gray-800 cursor-pointer" />
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide">
          {/* Search Bar */}
          <div className="px-5 py-4">
            <div className="flex items-center gap-3 bg-gray-100 rounded-full px-4 py-3">
              <Search className="w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="장소, 활동 검색" 
                className="bg-transparent flex-1 outline-none text-sm placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="px-5 mb-4">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
              {categories.map((cat, idx) => (
                <button
                  key={cat.id}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    idx === 0 
                      ? 'bg-sky-500 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Place Grid */}
          <div className="px-5 pb-10">
            <div className="grid grid-cols-2 gap-4">
              {places.map((place, idx) => (
                <div key={idx} className="flex flex-col gap-2 group cursor-pointer">
                  <div className="w-full h-[160px] rounded-[15px] overflow-hidden relative shadow-sm border border-gray-100">
                    <img 
                      src={place.img} 
                      alt={place.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    />
                    <Heart className="absolute top-3 left-3 w-5 h-5 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                  </div>
                  <div className="px-1">
                    <h3 className="font-bold text-[14px] leading-snug group-hover:text-sky-500 transition-colors truncate">{place.name}</h3>
                    <p className="text-[12px] text-gray-500 font-light">{place.loc}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-[12px] font-bold">{place.star}</span>
                      <span className="text-[12px] text-gray-400">({place.count})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Fixed Bottom Nav */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-[85px] bg-white border-t border-gray-100 flex items-center justify-around px-4 sm:px-6 z-[200] rounded-t-[25px] shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
          <Link href="/">
            <div className="flex flex-col items-center gap-1 text-gray-300 cursor-pointer">
              <Home className="w-6 h-6 stroke-[1.5]" />
              <span className="text-[10px] font-medium">홈</span>
            </div>
          </Link>
          <div className="flex flex-col items-center gap-1 text-sky-500 cursor-pointer">
            <Compass className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px] font-medium">탐색</span>
          </div>
          <div className="relative -top-6">
            <div className="w-[60px] h-[60px] bg-sky-500 rounded-full flex items-center justify-center shadow-xl shadow-sky-200 cursor-pointer hover:scale-105 active:scale-95 transition-transform border-[4px] border-white">
              <Plus className="w-8 h-8 text-white stroke-[3px]" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-1 text-gray-300 cursor-pointer">
            <MessageCircle className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px] font-medium">커뮤니티</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-gray-300 cursor-pointer">
            <User className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px] font-medium">마이페이지</span>
          </div>
        </nav>
      </div>
    </div>
  );
}
