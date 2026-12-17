import { useLayoutEffect, useRef, useState } from 'react'
import type { VideoHTMLAttributes } from 'react'
import { CircleNotch, VideoCameraSlash } from '@phosphor-icons/react'

type State = 'loading' | 'ok' | 'error'

type Props = VideoHTMLAttributes<HTMLVideoElement> & {
  /** 视频未加载时的宽高比占位（如 "16 / 9"） */
  ratio?: string
}

/**
 * 带加载态的视频首帧预览：
 * - 复用 .ldimg / .ldimg-ph 扫光 + spinner 占位，避免弱网/分享页视频白屏或黑块无反馈
 * - loadeddata / canplay 后淡入；解码失败显示失效占位
 */
export function LoadingVideo({ ratio, className, style, ...videoProps }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [state, setState] = useState<State>('loading')

  useLayoutEffect(() => {
    const v = ref.current
    if (v && v.readyState >= 2) setState('ok')
    else setState('loading')
  }, [videoProps.src])

  return (
    <span className="ldimg" style={ratio ? { aspectRatio: ratio } : undefined}>
      <video
        {...videoProps}
        ref={ref}
        className={className}
        style={style}
        data-video-state={state}
        onLoadedData={(e) => {
          setState('ok')
          videoProps.onLoadedData?.(e)
        }}
        onCanPlay={(e) => {
          setState('ok')
          videoProps.onCanPlay?.(e)
        }}
        onError={(e) => {
          setState('error')
          videoProps.onError?.(e)
        }}
      />
      {state !== 'ok' && (
        <span className={`ldimg-ph${state === 'error' ? ' is-error' : ''}`} aria-hidden="true">
          {state === 'error' ? (
            <VideoCameraSlash size={22} weight="thin" />
          ) : (
            <CircleNotch size={22} weight="bold" className="ldimg-spin" />
          )}
        </span>
      )}
    </span>
  )
}
