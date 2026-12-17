import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { Lock, ImageSquare, PushPin, ShareFat, LinkSimple } from '@phosphor-icons/react'
import type { Album, Photo } from '../lib/types'
import { relativeTime } from '../lib/format'
import { useT } from '../lib/i18n'
import { LoadingImage } from './LoadingImage'
import { LoadingVideo } from './LoadingVideo'

interface Props {
  album: Album
  covers: Photo[]
  delay?: number
  onShare?: (album: Album) => void
}

export function AlbumCard({ album, covers, delay = 0, onShare }: Props) {
  const { t } = useT()
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="album-card">
        <Link to={`/album/${album.id}`} className="album-collage">
          {[0, 1, 2, 3].map((i) =>
            covers[i] ? (
              covers[i].kind === 'video' ? (
                <LoadingVideo
                  key={i}
                  className="album-collage-video"
                  src={`${covers[i].url}#t=0.1`}
                  preload="metadata"
                  muted
                  playsInline
                  tabIndex={-1}
                />
              ) : (
                <LoadingImage key={i} src={covers[i].url} alt="" loading="lazy" />
              )
            ) : (
              <div key={i} className="tile-empty">
                <ImageSquare size={20} />
              </div>
            ),
          )}
          {(album.type === 'wall' || album.shared) && (
            <div className="album-badges">
              {album.type === 'wall' && (
                <span className="album-type">
                  <PushPin size={11} weight="fill" />
                  {t('form.typeWall')}
                </span>
              )}
              {album.shared && (
                <span className="album-shared">
                  <LinkSimple size={11} weight="bold" />
                  {t('albums.shared')}
                </span>
              )}
            </div>
          )}
          {album.password && (
            <span className="album-lock">
              <Lock size={12} weight="fill" />
              {t('detail.locked')}
            </span>
          )}
        </Link>
        <div className="album-info">
          <Link to={`/album/${album.id}`} className="album-info-main">
            <h3>{album.name || t('album.untitled')}</h3>
            <p>
              {t('detail.meta', { n: album.photoIds.length, t: relativeTime(album.updatedAt) })}
            </p>
          </Link>
          {onShare && (
            <button
              type="button"
              className={`album-share-btn${album.shared ? ' is-shared' : ''}`}
              onClick={() => onShare(album)}
              aria-label={album.shared ? t('albums.sharedManage') : t('detail.share')}
              title={album.shared ? t('albums.sharedManage') : t('detail.share')}
            >
              <ShareFat size={16} weight={album.shared ? 'fill' : 'regular'} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
