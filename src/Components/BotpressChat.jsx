import { Fab, Webchat } from '@botpress/webchat'
import { useState } from 'react'

const CLIENT_ID = import.meta.env.VITE_BOTPRESS_CLIENT_ID

function BotpressChat() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Webchat
        clientId={CLIENT_ID}
        style={{
          width: '400px',
          height: '600px',
          display: isOpen ? 'flex' : 'none',
          position: 'fixed',
          bottom: '90px',
          right: '20px',
          zIndex: 9999,
        }}
      />

      <Fab
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '64px',
          height: '64px',
          zIndex: 10000,
        }}
      />
    </>
  )
}

export default BotpressChat