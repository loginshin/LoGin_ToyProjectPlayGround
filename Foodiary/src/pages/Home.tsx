import React from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/diaryDB';

const Home: React.FC = () => {
  // DB에서 실시간으로 목록 가져오기 (방문 날짜 역순)
  const entries = useLiveQuery(() => 
    db.entries.orderBy('visitDate').reverse().toArray()
  );

  const handleDelete = async (id: number, e: React.MouseEvent) => {
    e.preventDefault(); // 링크 이동 방지
    if (window.confirm('이 맛있는 기억을 정말 지울까요?')) {
      await db.entries.delete(id);
    }
  };

  return (
    <div className="p-4 min-h-full pb-24 font-sketch">
      <div className="flex justify-between items-end mb-8 pt-4 border-b-2 border-pencil/20 dark:border-chalk/20 pb-2">
        <div>
          <h1 className="text-5xl font-bold text-pencil dark:text-chalk transform -rotate-1">My Food Diary</h1>
          <p className="text-2xl text-pencil-light dark:text-chalk-dim mt-1 ml-1">총 {entries?.length || 0}개의 추억</p>
        </div>
        <Link 
          to="/write" 
          className="bg-highlight-orange text-white w-12 h-12 rounded-full border-2 border-pencil dark:border-chalk flex items-center justify-center text-3xl shadow-sketch hover:shadow-sketch-hover active:shadow-sketch-active transition-all transform hover:-rotate-12"
        >
          +
        </Link>
      </div>

      <div className="grid gap-8">
        {entries?.map((entry) => (
          <div 
            key={entry.id} 
            className="group relative bg-white dark:bg-blackboard-light p-3 pb-8 shadow-sketch dark:shadow-sketch-white border-2 border-pencil dark:border-chalk transform transition-all duration-300 hover:-translate-y-1 hover:rotate-1"
          >
            {/* Tape effect */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-paper-200/80 dark:bg-gray-700/50 border border-white/40 shadow-sm rotate-1 z-10"></div>

            {/* Polaroid Image Area */}
            <div className="relative aspect-[4/3] bg-paper-100 dark:bg-blackboard border-2 border-pencil dark:border-chalk mb-4 overflow-hidden">
              {entry.photo ? (
                <img 
                  src={entry.photo} 
                  alt={entry.restaurantName} 
                  className="w-full h-full object-cover sepia-[.3] contrast-125"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl text-pencil/20 dark:text-chalk/20 bg-paper-pattern">
                  🍽️
                </div>
              )}
              
              <button 
                onClick={(e) => entry.id && handleDelete(entry.id, e)}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white dark:bg-blackboard border-2 border-pencil dark:border-chalk flex items-center justify-center text-highlight-red hover:bg-highlight-red hover:text-white transition-colors z-20"
              >
                <span className="text-xl font-bold">X</span>
              </button>
            </div>

            {/* Handwritten Content */}
            <div className="px-2">
              <div className="flex justify-between items-start mb-2 border-b border-pencil/20 dark:border-chalk/20 border-dashed pb-2">
                <h2 className="text-3xl font-bold text-pencil dark:text-chalk">
                  {entry.restaurantName}
                </h2>
                <span className="text-xl text-pencil-light dark:text-chalk-dim transform rotate-2">
                  {entry.visitDate}
                </span>
              </div>
              
              <div className="flex items-center gap-1 text-highlight-orange mb-3 text-2xl">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={i < (entry.rating || 0) ? 'opacity-100' : 'opacity-20'}>★</span>
                ))}
              </div>

              <p className="text-2xl text-pencil dark:text-chalk leading-relaxed whitespace-pre-wrap">
                "{entry.note}"
              </p>
              
              {entry.latitude && (
                <div className="mt-4 flex items-center gap-2 text-pencil-light dark:text-chalk-dim">
                  <span className="text-highlight-red animate-bounce">📍</span>
                  <span className="text-lg">Location Saved</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Empty State */}
        {entries && entries.length === 0 && (
          <div className="text-center py-24 border-4 border-dashed border-pencil/30 dark:border-chalk/30 rounded-3xl m-4">
            <div className="text-8xl mb-4 opacity-50">📝</div>
            <p className="text-3xl text-pencil dark:text-chalk mb-6">아직 일기가 비어있어요.</p>
            <Link 
              to="/write" 
              className="inline-block px-8 py-3 bg-paper-100 dark:bg-blackboard border-2 border-pencil dark:border-chalk rounded-full text-2xl text-pencil dark:text-chalk hover:bg-highlight-orange hover:text-white hover:border-transparent transition-all shadow-sketch active:shadow-none active:translate-x-1 active:translate-y-1"
            >
              첫 기록 남기기 ✏️
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
