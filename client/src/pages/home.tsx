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
import bannerImg from '@assets/banner_1768186626783.png';
import parkImg from '@assets/stock_images/han_river_park_seoul_961e6b70.jpg';
import cafeImg from '@assets/stock_images/cozy_korean_cafe_int_30540cfd.jpg';
import potteryImg from '@assets/stock_images/pottery_ceramic_work_081324e4.jpg';
import galleryImg from '@assets/stock_images/modern_art_gallery_e_6114cef1.jpg';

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
              <div className="flex items-center justify-between px-5 mb-[17px] relative">
                <h2 className="text-xl font-bold text-slate-900">내 취향에 맞는 활동 추천</h2>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="text-[13px] text-[#767676] font-light flex items-center absolute right-5 top-1/2 -translate-y-1/2 h-8 px-3 rounded-full border-gray-200 bg-white shadow-sm hover:bg-gray-50 active:scale-95 transition-transform"
                  data-testid="button-more-section-1"
                  onClick={() => window.location.href = '/discover?category=recommendation'}
                >
                  더보기 +
                </Button>
              </div>
              
              <ScrollArea className="w-full">
                <div className="flex px-5 gap-[15px] pb-4">
                  {/* Card 1 */}
                  <div className="min-w-[260px] h-[320px] relative rounded-[15px] overflow-hidden group shrink-0 shadow-md">
                    <img 
                      src={palaceImg}
                      alt="Palace" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      <Heart className="w-6 h-6 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                      <Info className="w-6 h-6 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                    </div>
                    <div className="absolute bottom-5 left-4 right-4">
                      <h3 className="text-white text-lg font-bold mb-2 leading-tight">눈 내린 고궁과 온실 속 티타임</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {['#혼자놀기', '#눈오는날', '#고궁산책'].map((tag) => (
                          <span key={tag} className="text-[11px] px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-white border border-white/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="min-w-[260px] h-[320px] relative rounded-[15px] overflow-hidden group shrink-0 shadow-md">
                    <img 
                      src={beachImg}
                      alt="Beach" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      <Heart className="w-6 h-6 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                      <Info className="w-6 h-6 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                    </div>
                    <div className="absolute bottom-5 left-4 right-4">
                      <h3 className="text-white text-lg font-bold mb-2 leading-tight">겨울바다 여행과 강릉 감성 한 스푼</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {['#4인여행', '#겨울바다', '#맛집투어'].map((tag) => (
                          <span key={tag} className="text-[11px] px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-white border border-white/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Spacer to ensure 20px margin after the last card */}
                  <div className="min-w-[20px] shrink-0" />
                </div>
                <ScrollBar orientation="horizontal" className="hidden" />
              </ScrollArea>
            </section>

            {/* Section 2: 오늘을 특별하게 만드는 방법 */}
            <section className="mt-8 overflow-visible">
              <div className="flex items-center justify-between px-5 mb-[17px] relative">
                <h2 className="text-xl font-bold text-slate-900">오늘을 특별하게 만드는 방법</h2>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="text-[13px] text-[#767676] font-light flex items-center absolute right-5 top-1/2 -translate-y-1/2 h-8 px-3 rounded-full border-gray-200 bg-white shadow-sm hover:bg-gray-50 active:scale-95 transition-transform"
                  data-testid="button-more-section-2"
                  onClick={() => window.location.href = '/discover?category=daily'}
                >
                  더보기 +
                </Button>
              </div>
              
              <ScrollArea className="w-full">
                <div className="flex px-5 gap-[15px] pb-6">
                  {/* Small Card 1 */}
                  <div className="min-w-[140px] shrink-0 flex flex-col gap-2 group cursor-pointer">
                    <div className="w-full h-[140px] rounded-[15px] overflow-hidden relative shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                      <img 
                        src={perfumeImg}
                        alt="Perfume" 
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                      <Heart className="absolute top-2 left-2 w-5 h-5 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[15px] leading-tight group-hover:text-sky-600 transition-colors">닷노트</h3>
                      <p className="text-[12px] text-gray-500">강남구 향수공방</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-[12px] font-bold">5.0</span>
                        <span className="text-[12px] text-gray-400">(1.5k)</span>
                      </div>
                    </div>
                  </div>

                  {/* Small Card 2 */}
                  <div className="min-w-[140px] shrink-0 flex flex-col gap-2 group cursor-pointer">
                    <div className="w-full h-[140px] rounded-[15px] overflow-hidden relative shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                      <img 
                        src={libraryImg}
                        alt="Library" 
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                      <Heart className="absolute top-2 left-2 w-5 h-5 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[15px] leading-tight group-hover:text-sky-600 transition-colors truncate">현대카드 뮤직라이브러리</h3>
                      <p className="text-[12px] text-gray-500">용산구 도서관</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-[12px] font-bold">5.0</span>
                        <span className="text-[12px] text-gray-400">(800)</span>
                      </div>
                    </div>
                  </div>

                  {/* Small Card 3 */}
                  <div className="min-w-[140px] shrink-0 flex flex-col gap-2 group cursor-pointer">
                    <div className="w-full h-[140px] rounded-[15px] overflow-hidden relative shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                      <img 
                        src={cafeImg}
                        alt="Cafe" 
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                      <Heart className="absolute top-2 left-2 w-5 h-5 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[15px] leading-tight group-hover:text-sky-600 transition-colors">온도커피</h3>
                      <p className="text-[12px] text-gray-500">성수동 카페</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-[12px] font-bold">4.8</span>
                        <span className="text-[12px] text-gray-400">(2.3k)</span>
                      </div>
                    </div>
                  </div>

                  {/* Small Card 4 */}
                  <div className="min-w-[140px] shrink-0 flex flex-col gap-2 group cursor-pointer">
                    <div className="w-full h-[140px] rounded-[15px] overflow-hidden relative shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                      <img 
                        src={potteryImg}
                        alt="Pottery" 
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                      <Heart className="absolute top-2 left-2 w-5 h-5 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[15px] leading-tight group-hover:text-sky-600 transition-colors">흙공방</h3>
                      <p className="text-[12px] text-gray-500">홍대 도자기체험</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-[12px] font-bold">4.9</span>
                        <span className="text-[12px] text-gray-400">(1.1k)</span>
                      </div>
                    </div>
                  </div>

                  {/* Spacer to ensure 20px margin after the last card */}
                  <div className="min-w-[20px] shrink-0" />
                </div>
                <ScrollBar orientation="horizontal" className="hidden" />
              </ScrollArea>
            </section>

            {/* Banner */}
            <section className="mt-8 px-0 flex justify-center w-full">
               <img 
                 src={bannerImg} 
                 alt="New Year Coupon Pack" 
                 className="w-full h-auto block"
                 style={{ objectFit: 'contain' }}
               />
            </section>

            {/* Section 3: 내 주변의 새로운 발견 */}
            <section className="mt-10 px-5">
              <h2 className="text-xl font-bold text-slate-900 mb-[17px]">내 주변의 새로운 발견</h2>
              
              {/* List Items */}
              <div className="flex flex-col gap-6">
                {/* Item 1 */}
                <div className="flex gap-4 relative">
                  <div className="w-[80px] h-[80px] rounded-[12px] overflow-hidden shrink-0">
                    <img 
                      src={comicCafeImg}
                      alt="Place" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <Heart className="absolute top-2 left-2 w-4 h-4 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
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
                <div className="flex gap-4 relative">
                  <div className="w-[80px] h-[80px] rounded-[12px] overflow-hidden shrink-0">
                    <img 
                      src={cinemaImg}
                      alt="Place" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <Heart className="absolute top-2 left-2 w-4 h-4 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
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
                <div className="flex gap-4 relative">
                  <div className="w-[80px] h-[80px] rounded-[12px] overflow-hidden shrink-0">
                    <img 
                      src={parkImg}
                      alt="Place" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <Heart className="absolute top-2 left-2 w-4 h-4 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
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
