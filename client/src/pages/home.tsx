import { 
  Search, 
  Menu, 
  Heart, 
  Info, 
  Star, 
  Home, 
  Compass, 
  MessageCircle, 
  User, 
  MapPin,
  ArrowRight
} from "lucide-react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Import stock images
import palaceImg from '@assets/stock_images/korean_palace_winter_9e5931cb.jpg';
import beachImg from '@assets/stock_images/winter_sea_beach_66cbd965.jpg';
import perfumeImg from '@assets/stock_images/perfume_making_works_81b7327b.jpg';
import libraryImg from '@assets/stock_images/modern_vinyl_library_04729a47.jpg';
import comicCafeImg from '@assets/stock_images/cozy_comic_book_cafe_e96dcdc1.jpg';
import cinemaImg from '@assets/stock_images/cinema_theater_inter_36a21a03.jpg';
import parkImg from '@assets/stock_images/han_river_park_seoul_961e6b70.jpg';

export default function HomePage() {
  return (
    <div className="flex justify-center bg-slate-100 min-h-screen">
      <div className="w-full max-w-[390px] min-h-screen bg-white pb-24 font-sans text-slate-900 shadow-xl relative overflow-hidden flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-5 pt-[18px] pb-2 bg-white sticky top-0 z-50">
          <div className="text-2xl font-bold text-sky-500 font-sans tracking-tighter" style={{ marginLeft: '0px' }}>
            <span className="flex items-center gap-1">
              <Compass className="w-6 h-6" />
              ROUTEY
            </span>
          </div>
          <div className="flex items-center gap-[17px]" style={{ marginRight: '0px' }}>
            <Search className="w-6 h-6 text-slate-800" />
            <Menu className="w-6 h-6 text-slate-800" />
          </div>
        </header>

        <ScrollArea className="flex-1 w-full">
          <div className="pb-8">
            {/* Section 1: 내 취향에 맞는 활동 추천 */}
            <section className="mt-10">
              <div className="flex items-center justify-between px-5 mb-[17px]">
                <h2 className="text-xl font-bold text-slate-900">내 취향에 맞는 활동 추천</h2>
                <span className="text-sm text-gray-400 flex items-center">더보기 +</span>
              </div>
              
              <div className="flex overflow-x-auto px-5 gap-[10px] pb-4 scrollbar-hide">
                {/* Card 1 */}
                <div className="min-w-[290px] h-[355px] relative rounded-[10px] overflow-hidden group shrink-0">
                  <img 
                    src={palaceImg}
                    alt="Palace" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <Heart className="w-6 h-6 text-white" />
                    <Info className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute bottom-6 left-4 right-4">
                    <h3 className="text-white text-xl font-bold mb-2">눈 내린 고궁과 온실 속 티타임</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {['#혼자놀기', '#눈오는날', '#고궁산책', '#장박뷰맛집', '#20대감성'].map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white border border-white/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="min-w-[290px] h-[355px] relative rounded-[10px] overflow-hidden group shrink-0">
                  <img 
                    src={beachImg}
                    alt="Beach" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <Heart className="w-6 h-6 text-white" />
                    <Info className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute bottom-6 left-4 right-4">
                    <h3 className="text-white text-xl font-bold mb-2">겨울바다 여행</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {['#4인여행', '#겨울바다'].map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white border border-white/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: 오늘을 특별하게 만드는 방법 */}
            <section className="mt-8">
              <div className="flex items-center justify-between px-5 mb-[17px]">
                <h2 className="text-xl font-bold text-slate-900">오늘을 특별하게 만드는 방법</h2>
                <span className="text-sm text-gray-400 flex items-center">더보기 +</span>
              </div>
              
              <div className="flex overflow-x-auto px-5 gap-[15px] pb-4 scrollbar-hide">
                {/* Small Card 1 */}
                <div className="min-w-[160px] shrink-0 flex flex-col gap-2">
                  <div className="w-full h-[160px] rounded-[10px] overflow-hidden relative">
                    <img 
                      src={perfumeImg}
                      alt="Perfume" 
                      className="w-full h-full object-cover"
                    />
                    <Heart className="absolute top-3 left-3 w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base">닷노트</h3>
                    <p className="text-xs text-gray-500">강남구 향수공방</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-bold">5.0</span>
                      <span className="text-xs text-gray-400">(1,500)</span>
                    </div>
                  </div>
                </div>

                {/* Small Card 2 */}
                <div className="min-w-[160px] shrink-0 flex flex-col gap-2">
                  <div className="w-full h-[160px] rounded-[10px] overflow-hidden relative">
                    <img 
                      src={libraryImg}
                      alt="Library" 
                      className="w-full h-full object-cover"
                    />
                    <Heart className="absolute top-3 left-3 w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base tracking-tight">현대카드 뮤직라이브러리</h3>
                    <p className="text-xs text-gray-500">용산구 도서관</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-bold">5.0</span>
                      <span className="text-xs text-gray-400">(800)</span>
                    </div>
                  </div>
                </div>

                 {/* Small Card 3 (Partial to show scroll) */}
                 <div className="min-w-[160px] shrink-0 flex flex-col gap-2 opacity-50">
                  <div className="w-full h-[160px] rounded-[10px] overflow-hidden relative bg-gray-200">
                     {/* Placeholder */}
                  </div>
                </div>
              </div>
            </section>

            {/* Banner */}
            <section className="mt-8 mx-0 bg-pink-50 h-[100px] flex items-center justify-between px-6 relative overflow-hidden">
               <div className="z-10">
                 <p className="text-xs text-blue-600 font-bold mb-1">루티가 처음인 고객님께 !</p>
                 <h3 className="text-xl font-extrabold text-slate-800 leading-tight">새해기념<br/>웰컴 쿠폰팩 !</h3>
               </div>
               <div className="bg-white rounded-full p-6 shadow-sm z-10 border-2 border-dashed border-blue-200">
                 <span className="text-blue-600 font-black text-xl">2026</span>
               </div>
               {/* Decorative circles */}
               <div className="absolute -right-4 -bottom-10 w-32 h-32 bg-pink-100 rounded-full blur-2xl"></div>
            </section>

            {/* Section 3: 내 주변의 새로운 발견 */}
            <section className="mt-10 px-5">
              <h2 className="text-xl font-bold text-slate-900 mb-4">내 주변의 새로운 발견</h2>
              
              {/* Filter Chips */}
              <div className="flex overflow-x-auto gap-2 mb-6 scrollbar-hide">
                {['데이트', '카페', '뷰맛집', '새로오픈', '넓은', '혼밥'].map((chip) => (
                  <Badge 
                    key={chip} 
                    variant="outline" 
                    className="rounded-full px-4 py-1.5 font-normal text-slate-500 border-slate-200 whitespace-nowrap bg-white hover:bg-slate-50"
                  >
                    {chip}
                  </Badge>
                ))}
              </div>

              {/* List Items */}
              <div className="flex flex-col gap-6">
                {/* Item 1 */}
                <div className="flex gap-4">
                  <div className="w-[80px] h-[80px] rounded-[12px] overflow-hidden shrink-0">
                    <img 
                      src={comicCafeImg}
                      alt="Place" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center gap-1">
                    <h3 className="font-bold text-base">벌툰 논현점</h3>
                    <p className="text-sm text-gray-400">서울-강남구</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>도보 5~10분 (3km)</span>
                    </div>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex gap-4">
                  <div className="w-[80px] h-[80px] rounded-[12px] overflow-hidden shrink-0">
                    <img 
                      src={cinemaImg}
                      alt="Place" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center gap-1">
                    <h3 className="font-bold text-base">KU 시네마테크</h3>
                    <p className="text-sm text-gray-400">서울-강남구</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>도보 5~10분 (3km)</span>
                    </div>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex gap-4">
                  <div className="w-[80px] h-[80px] rounded-[12px] overflow-hidden shrink-0">
                    <img 
                      src={parkImg}
                      alt="Place" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center gap-1">
                    <h3 className="font-bold text-base">망원 한강공원</h3>
                    <p className="text-sm text-gray-400">서울-강남구</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>도보 5~10분 (3km)</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </ScrollArea>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-end z-50 h-[80px] pb-6 rounded-t-[20px] shadow-[0_-5px_10px_rgba(0,0,0,0.02)]">
          <div className="flex flex-col items-center gap-1 text-slate-800">
            <Home className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px]">홈</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-gray-400">
            <Compass className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px]">탐색</span>
          </div>
          <div className="relative -top-5">
             <div className="w-14 h-14 bg-sky-500 rounded-full flex items-center justify-center shadow-lg shadow-sky-200">
               <div className="w-0.5 h-6 bg-white rounded-full"></div>
             </div>
          </div>
          <div className="flex flex-col items-center gap-1 text-gray-400">
            <MessageCircle className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px]">커뮤니티</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-gray-400">
            <User className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px]">마이페이지</span>
          </div>
        </div>
      </div>
    </div>
  );
}
