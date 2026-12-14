import { GENERAL_MESSAGE } from '../config'
import WhatsAppButton from './WhatsAppButton'
import { WhatsAppIcon } from './illustrations'

export default function FloatingWhatsApp() {
  return (
    <WhatsAppButton
      message={GENERAL_MESSAGE}
      className="wa-float"
      ariaLabel="Chat with Manoranjan on WhatsApp"
      cursorLabel="CHAT"
      magnetic={false}
    >
      <WhatsAppIcon />
      <span className="wa-float__label mono">WhatsApp</span>
    </WhatsAppButton>
  )
}
