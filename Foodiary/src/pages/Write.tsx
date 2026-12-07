import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../db/diaryDB';
import type { FoodEntry } from '../types/entry';

const Write: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [restaurantName, setRestaurantName] = useState('');
  const [note, setNote] = useState('');
  const [rating, setRating] = useState(5);
  const [photo, setPhoto] = useState<string | undefined>();
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  // 사진 업로드 처리 (Base64 변환)
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // 현재 위치 가져오기
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert('이 브라우저에서는 위치 서비스를 지원하지 않습니다.');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setIsLocating(false);
      },
      (error) => {
        console.error('Error getting location:', error);
        alert('위치 정보를 가져오는 데 실패했습니다.');
        setIsLocating(false);
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!restaurantName || !note) {
      alert('식당 이름과 한 줄 일기를 입력해주세요!');
      return;
    }

    const newEntry: FoodEntry = {
      // id is auto-incremented in Dexie if not provided, or we can let it be undefined for auto-increment
      // but the type might require string. Let's check db definition if needed. 
      // Assuming auto-increment or string UUID. The previous code used string.
      // Let's use Date.now() for simplicity if the type is number, or string if string.
      // Based on Home.tsx, id seems to be used as key.
      restaurantName,
      note,
      rating,
      photo,
      latitude: location?.lat,
      longitude: location?.lng,
      visitDate: new Date().toISOString().split('T')[0], // YYYY-MM-DD
      createdAt: new Date().toISOString(),
    };

    try {
      await db.entries.add(newEntry);
      alert('맛있는 추억이 저장되었습니다! 😋');
      navigate('/');
    } catch (error) {
      console.error('Failed to save entry:', error);
      alert('저장에 실패했습니다.');
    }
  };

  return (
    <div className="p-4 min-h-full pb-24 font-sketch">
      <header className="flex items-center mb-6 border-b-2 border-pencil/20 dark:border-chalk/20 pb-4">
        <button 
          onClick={() => navigate(-1)} 
          className="mr-4 text-3xl text-pencil dark:text-chalk hover:text-highlight-orange transition-colors"
        >
          ←
        </button>
        <h1 className="text-4xl font-bold text-pencil dark:text-chalk">새 일기 쓰기</h1>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* 사진 업로드 영역 */}
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="relative w-full aspect-video bg-paper-100 dark:bg-blackboard-light rounded-sm flex flex-col items-center justify-center border-4 border-dashed border-pencil/40 dark:border-chalk/40 overflow-hidden cursor-pointer hover:border-highlight-orange transition-colors group"
        >
          {photo ? (
            <img src={photo} alt="Preview" className="w-full h-full object-cover sepia-[.3] contrast-125 transform group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <>
              <span className="text-6xl mb-2 group-hover:scale-110 transition-transform">📸</span>
              <span className="text-2xl text-pencil-light dark:text-chalk-dim">사진을 붙여주세요</span>
            </>
          )}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handlePhotoChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        {/* 식당 이름 */}
        <div className="relative">
          <label className="block text-2xl font-bold text-pencil dark:text-chalk mb-2">식당 이름</label>
          <input
            type="text"
            value={restaurantName}
            onChange={(e) => setRestaurantName(e.target.value)}
            className="w-full px-2 py-2 bg-transparent border-b-2 border-pencil dark:border-chalk text-2xl text-pencil dark:text-chalk focus:border-highlight-orange outline-none transition placeholder-pencil-light/50 dark:placeholder-chalk-dim/50"
            placeholder="어디서 드셨나요?"
            required
          />
        </div>

        {/* 평점 선택 */}
        <div>
          <label className="block text-2xl font-bold text-pencil dark:text-chalk mb-4">오늘의 평점</label>
          <div className="flex justify-between gap-2 px-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setRating(num)}
                className={`w-12 h-12 rounded-full border-2 text-2xl font-bold transition-all transform hover:scale-110 ${
                  rating >= num 
                    ? 'bg-highlight-orange border-pencil text-white shadow-sketch' 
                    : 'bg-transparent border-pencil-light dark:border-chalk-dim text-pencil-light dark:text-chalk-dim'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        {/* 한 줄 일기 */}
        <div className="relative">
          <label className="block text-2xl font-bold text-pencil dark:text-chalk mb-2">한 줄 일기</label>
          <div className="relative">
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-4 py-3 bg-paper-100 dark:bg-blackboard-light border-2 border-pencil dark:border-chalk rounded-sm text-2xl text-pencil dark:text-chalk focus:border-highlight-orange outline-none transition h-32 shadow-sm leading-relaxed"
              placeholder="맛의 감동을 기록해보세요..."
              required
            />
            {/* Decorative lines for textarea */}
            <div className="absolute top-10 left-4 right-4 h-px bg-pencil/10 dark:bg-chalk/10 pointer-events-none"></div>
            <div className="absolute top-20 left-4 right-4 h-px bg-pencil/10 dark:bg-chalk/10 pointer-events-none"></div>
          </div>
        </div>

        {/* 위치 정보 */}
        <div>
          <label className="block text-2xl font-bold text-pencil dark:text-chalk mb-2">위치 정보</label>
          <button
            type="button"
            onClick={handleGetLocation}
            disabled={isLocating}
            className="w-full py-3 border-2 border-pencil dark:border-chalk text-pencil dark:text-chalk text-xl font-bold rounded-sm hover:bg-paper-200 dark:hover:bg-gray-800 transition flex items-center justify-center gap-2 border-dashed"
          >
            {isLocating ? (
              <span className="animate-pulse">위치 찾는 중... 📡</span>
            ) : location ? (
              <>📍 위치 저장됨 ({location.lat.toFixed(4)}, {location.lng.toFixed(4)})</>
            ) : (
              '📍 현재 위치 추가하기'
            )}
          </button>
        </div>

        {/* 저장 버튼 */}
        <button
          type="submit"
          className="w-full py-4 bg-highlight-orange text-white font-bold text-3xl rounded-sm border-2 border-pencil shadow-sketch hover:shadow-sketch-hover active:shadow-sketch-active active:translate-x-1 active:translate-y-1 transition-all transform -rotate-1 hover:rotate-0 mt-8"
        >
          기억 저장하기 ✨
        </button>
      </form>
    </div>
  );
};

export default Write;
