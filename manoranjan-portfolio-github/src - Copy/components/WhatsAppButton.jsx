import { whatsappUrl } from '../lib/whatsapp'
import { magneticHandlers, useViewportProfile } from '../hooks'
import { playClick } from '../lib/sound'

export default function WhatsAppButton({
  message,
  className = 'btn',
  children,
  ariaLabel,
  cursorLabel = 'CHAT',
  magnetic = true,
}) {
  const { isMobile, prefersReducedMotion, isFinePointer } = useViewportProfile()
  const mag = magnetic && !isMobile && !prefersReducedMotion && isFinePointer

  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      onClick={() => playClick()}
      {...magneticHandlers(0.22, !mag)}
    >
      {children}
    </a>
  )
}
