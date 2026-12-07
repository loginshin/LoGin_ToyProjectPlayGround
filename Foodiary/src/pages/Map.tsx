import React, { useState } from 'react';
import { Map as KakaoMap, MapMarker, CustomOverlayMap } from 'react-kakao-maps-sdk';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/diaryDB';
import type { FoodEntry } from '../types/entry';

const Map: React.FC = () => {
  const entries = useLiveQuery(() => db.entries.toArray());
  const [selectedEntry, setSelectedEntry] = useState<FoodEntry | null>(null);

  // 위치 정보가 있는 일기들만 필터링
  // Ensure we filter out entries without valid lat/lng
  const validEntries = entries?.filter(entry => 
    entry.latitude !== undefined && entry.latitude !== null && 
    entry.longitude !== undefined && entry.longitude !== null
  ) || [];

  return (
    <div className="relative w-full h-full flex flex-col pb-24 font-sketch">
      <header className="p-4 bg-paper-50/90 dark:bg-blackboard/90 backdrop-blur-sm border-b-2 border-pencil dark:border-chalk z-10 flex justify-between items-center">
        <h1 className="text-4xl font-bold text-pencil dark:text-chalk tracking-wide transform -rotate-1">
          Food Map 🗺️
        </h1>
        <div className="text-xl font-bold bg-highlight-orange text-white px-3 py-1 rounded-sm border-2 border-pencil shadow-sketch transform rotate-2">
          {validEntries.length} SPOTS
        </div>
      </header>

      <div className="flex-1 w-full relative p-2 bg-paper-pattern">
        {/* Map Frame */}
        <div className="w-full h-full border-4 border-pencil dark:border-chalk rounded-sm overflow-hidden shadow-sketch relative">
          <KakaoMap
            center={{ lat: 37.5665, lng: 126.9780 }} // 기본 서울 중심
            style={{ width: '100%', height: '100%' }}
            level={7}
          >
            {validEntries.map((entry) => (
              <React.Fragment key={entry.id}>
                <MapMarker
                  position={{ lat: entry.latitude!, lng: entry.longitude! }}
                  onClick={() => setSelectedEntry(entry)}
                  image={{
                    src: "https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/markerStar.png",
                    size: { width: 24, height: 35 },
                  }}
                />
                
                {selectedEntry?.id === entry.id && (
                  <CustomOverlayMap
                    position={{ lat: entry.latitude!, lng: entry.longitude! }}
                    yAnchor={1.4}
                  >
                    <div className="relative bg-paper-50 dark:bg-blackboard p-4 rounded-sm shadow-sketch dark:shadow-sketch-white border-2 border-pencil dark:border-chalk min-w-[220px] max-w-[250px] animate-in fade-in zoom-in duration-200 transform -rotate-1">
                      {/* Tape effect */}
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-paper-200/80 dark:bg-gray-700/50 border border-white/40 shadow-sm z-10"></div>

                      <button 
                        onClick={() => setSelectedEntry(null)}
                        className="absolute -top-3 -right-3 w-8 h-8 bg-highlight-red text-white rounded-full border-2 border-pencil dark:border-chalk flex items-center justify-center font-bold shadow-sm hover:scale-110 transition-transform"
                      >
                        X
                      </button>
                      
                      <div className="flex flex-col gap-2">
                        <div className="flex gap-3 items-start">
                          {entry.photo ? (
                            <img src={entry.photo} className="w-16 h-16 rounded-sm border border-pencil dark:border-chalk object-cover sepia-[.3]" alt="" />
                          ) : (
                            <div className="w-16 h-16 bg-paper-200 dark:bg-blackboard-light rounded-sm border border-pencil dark:border-chalk flex items-center justify-center text-3xl">🍽️</div>
                          )}
                          <div>
                            <h3 className="text-2xl font-bold text-pencil dark:text-chalk leading-none mb-1">{entry.restaurantName}</h3>
                            <div className="flex text-highlight-orange text-lg">
                              {Array.from({ length: entry.rating || 0 }).map((_, i) => <span key={i}>★</span>)}
                            </div>
                          </div>
                        </div>
                        <p className="mt-2 text-xl text-pencil dark:text-chalk leading-tight font-medium border-t border-pencil/20 dark:border-chalk/20 pt-2 border-dashed">
                          "{entry.note}"
                        </p>
                      </div>
                    </div>
                  </CustomOverlayMap>
                )}
              </React.Fragment>
            ))}
          </KakaoMap>

          {/* 안내 메시지 */}
          <div className="absolute top-4 left-4 right-4 z-20 pointer-events-none">
            <div className="bg-paper-50/90 dark:bg-blackboard/90 text-pencil dark:text-chalk text-lg font-bold px-4 py-2 rounded-sm border-2 border-pencil dark:border-chalk shadow-sketch inline-block backdrop-blur-sm transform rotate-1">
              💡 지도가 안 보이면 API 키를 확인해주세요!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;
