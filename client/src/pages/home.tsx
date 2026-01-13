import { useEffect, useRef } from "react";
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
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

// Import stock images
import s1_1Img from '@assets/s1-1_1768265879267.png';
import palaceImg from '@assets/stock_images/korean_palace_winter_9e5931cb.jpg';
import beachImg from '@assets/stock_images/winter_sea_beach_66cbd965.jpg';
import perfumeImg from '@assets/stock_images/perfume_making_works_81b7327b.jpg';
import libraryImg from '@assets/stock_images/modern_vinyl_library_04729a47.jpg';
import comicCafeImg from '@assets/stock_images/cozy_comic_book_cafe_e96dcdc1.jpg';
import cinemaImg from '@assets/stock_images/cinema_theater_inter_36a21a03.jpg';
import parkImg from '@assets/stock_images/han_river_park_seoul_961e6b70.jpg';
import cafeImg from '@assets/stock_images/cozy_korean_cafe_int_30540cfd.jpg';
import potteryImg from '@assets/stock_images/pottery_ceramic_work_081324e4.jpg';
import galleryImg from '@assets/stock_images/modern_art_gallery_e_6114cef1.jpg';

const useDragScroll = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slider = ref.current;
    if (!slider) return;

    let isDown = false;
    let startX: number;
    let scrollLeft: number;

    const onMouseDown = (e: MouseEvent) => {
      isDown = true;
      slider.classList.add('active');
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    };

    const onMouseLeave = () => {
      isDown = false;
      slider.classList.remove('active');
    };

    const onMouseUp = () => {
      isDown = false;
      slider.classList.remove('active');
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2;
      slider.scrollLeft = scrollLeft - walk;
    };

    slider.addEventListener('mousedown', onMouseDown);
    slider.addEventListener('mouseleave', onMouseLeave);
    slider.addEventListener('mouseup', onMouseUp);
    slider.addEventListener('mousemove', onMouseMove);

    return () => {
      slider.removeEventListener('mousedown', onMouseDown);
      slider.removeEventListener('mouseleave', onMouseLeave);
      slider.removeEventListener('mouseup', onMouseUp);
      slider.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return ref;
};

export default function HomePage() {
  const scrollRef1 = useDragScroll();
  const scrollRef2 = useDragScroll();

  return (
    <div className="flex justify-center bg-[#F8F9FA] min-h-screen font-pretendard">
      <div className="w-full max-w-[430px] min-h-screen bg-white pb-[100px] shadow-2xl relative overflow-x-hidden flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-5 h-[60px] bg-white sticky top-0 z-[100] border-b border-gray-50">
          <div className="flex items-center gap-1 text-sky-500 font-bold text-xl tracking-tight">
            <Compass className="w-6 h-6" />
            <span>ROUTEY</span>
          </div>
          <div className="flex items-center gap-4">
            <Search className="w-6 h-6 text-gray-800 cursor-pointer" />
            <Menu className="w-6 h-6 text-gray-800 cursor-pointer" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide">
          {/* Section 1 */}
          <section className="mt-10">
            <div className="flex items-center justify-between px-5 mb-4">
              <h2 className="text-[19px] font-bold text-gray-900">내 취향에 맞는 활동 추천</h2>
              <Button 
                variant="ghost" 
                className="text-[13px] text-[#767676] font-light h-auto p-0 hover:bg-transparent"
                onClick={() => window.location.href = '/discover'}
              >
                더보기 +
              </Button>
            </div>
            <div 
              ref={scrollRef1}
              className="flex gap-[15px] px-5 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing select-none"
              style={{ scrollSnapType: 'x proximity' }}
            >
              {[
                { img: s1_1Img, title: "눈 내린 고궁과 온실 속 티타임", tags: ["#혼자놀기", "#눈오는날", "#고궁산책"] },
                { img: beachImg, title: "겨울바다 여행과 강릉 감성", tags: ["#4인여행", "#겨울바다", "#맛집투어"] }
              ].map((item, idx) => (
                <div key={idx} className="min-w-[280px] h-[350px] relative rounded-[20px] overflow-hidden shrink-0 shadow-lg scroll-snap-align-start group">
                  <img src={item.img} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <Heart className="w-6 h-6 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                    <Info className="w-6 h-6 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                  </div>
                  <div className="absolute bottom-6 left-5 right-5">
                    <h3 className="text-white text-xl font-bold mb-3 leading-tight">{item.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="text-[12px] px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/20 font-light">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              <div className="min-w-[20px] shrink-0" />
            </div>
          </section>

          {/* Section 2 */}
          <section className="mt-10">
            <div className="flex items-center justify-between px-5 mb-4">
              <h2 className="text-[19px] font-bold text-gray-900">오늘을 특별하게 만드는 방법</h2>
              <Button 
                variant="ghost" 
                className="text-[13px] text-[#767676] font-light h-auto p-0 hover:bg-transparent"
              >
                더보기 +
              </Button>
            </div>
            <div 
              ref={scrollRef2}
              className="flex gap-[15px] px-5 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing select-none"
            >
              {[
                { img: perfumeImg, name: "닷노트", loc: "강남구 향수공방", star: "5.0", count: "1.5k" },
                { img: libraryImg, name: "현대카드 뮤직라이브러리", loc: "용산구 도서관", star: "5.0", count: "800" },
                { img: cafeImg, name: "온도커피", loc: "성수동 카페", star: "4.8", count: "2.3k" }
              ].map((item, idx) => (
                <div key={idx} className="min-w-[150px] shrink-0 flex flex-col gap-2 group">
                  <div className="w-full h-[150px] rounded-[20px] overflow-hidden relative shadow-md border border-gray-100">
                    <img src={item.img} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <Heart className="absolute top-3 left-3 w-5 h-5 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                  </div>
                  <div className="px-1">
                    <h3 className="font-bold text-[15px] group-hover:text-sky-500 transition-colors truncate">{item.name}</h3>
                    <p className="text-[12px] text-gray-500 font-light">{item.loc}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-[12px] font-bold">{item.star}</span>
                      <span className="text-[12px] text-gray-400">({item.count})</span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="min-w-[20px] shrink-0" />
            </div>
          </section>

          {/* Section 3 */}
          <section className="mt-10 px-5 mb-10">
            <h2 className="text-[19px] font-bold text-gray-900 mb-5">내 주변의 새로운 발견</h2>
            <div className="flex flex-col gap-6">
              {[
                { img: comicCafeImg, name: "벌툰 논현점", loc: "서울-강남구", dist: "도보 5~10분" },
                { img: cinemaImg, name: "KU 시네마테크", loc: "서울-강남구", dist: "도보 10~15분" },
                { img: parkImg, name: "망원 한강공원", loc: "서울-마포구", dist: "차량 15분" }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-[15px] overflow-hidden shrink-0 shadow-sm border border-gray-50 relative">
                    <img src={item.img} alt="" className="w-full h-full object-cover" />
                    <Heart className="absolute top-2 left-2 w-4 h-4 text-white" fill="#A1A1A1" fillOpacity={0.61} strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-bold text-base">{item.name}</h3>
                    <p className="text-sm text-gray-400 font-light">{item.loc}</p>
                    <div className="flex items-center gap-1 text-[11px] text-gray-400 mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>{item.dist}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* Fixed Bottom Nav */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-[85px] bg-white border-t border-gray-100 flex items-center justify-around px-4 sm:px-6 z-[200] rounded-t-[25px] shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col items-center gap-1 text-sky-500 cursor-pointer">
            <Home className="w-6 h-6 stroke-[1.5]" />
            <span className="text-[10px] font-medium">홈</span>
          </div>
          <Link href="/discover">
            <div className="flex flex-col items-center gap-1 text-gray-300 cursor-pointer">
              <Compass className="w-6 h-6 stroke-[1.5]" />
              <span className="text-[10px] font-medium">탐색</span>
            </div>
          </Link>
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
