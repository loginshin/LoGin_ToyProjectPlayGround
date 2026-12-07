import React from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'

function PWABadge() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered: ' + r)
    },
    onRegisterError(error) {
      console.log('SW registration error', error)
    },
  })

  const close = () => {
    setOfflineReady(false)
    setNeedRefresh(false)
  }

  return (
    <div className="fixed bottom-24 left-4 right-4 z-[9999] pointer-events-none flex justify-center">
      {(offlineReady || needRefresh) && (
        <div className="bg-paper-50 dark:bg-blackboard p-4 rounded-lg shadow-sketch dark:shadow-sketch-white border-2 border-pencil dark:border-chalk pointer-events-auto flex flex-col gap-3 max-w-sm w-full animate-in slide-in-from-bottom-4 font-sketch">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-pencil dark:text-chalk">
              {offlineReady ? '오프라인 준비 완료!' : '새로운 업데이트!'}
            </span>
            <span className="text-lg text-pencil-light dark:text-chalk-dim">
              {offlineReady ? '인터넷 없이도 일기를 쓸 수 있어요.' : '새 기능을 보려면 새로고침 해주세요.'}
            </span>
          </div>
          <div className="flex gap-2">
            {needRefresh && (
              <button 
                className="flex-1 py-2 bg-highlight-orange text-white text-lg font-bold rounded border-2 border-pencil shadow-[2px_2px_0px_0px_rgba(45,45,45,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
                onClick={() => updateServiceWorker(true)}
              >
                업데이트
              </button>
            )}
            <button 
              className="flex-1 py-2 bg-white dark:bg-blackboard-light text-pencil dark:text-chalk text-lg font-bold rounded border-2 border-pencil dark:border-chalk shadow-[2px_2px_0px_0px_rgba(45,45,45,1)] dark:shadow-[2px_2px_0px_0px_#e0e0e0] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
              onClick={() => close()}
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default PWABadge
