import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { contactChannels, type ContactChannel } from '@/content/site'
import { trackEvent } from '@/analytics'

interface ContactChannelValue {
  active: ContactChannel
  hasChosen: boolean
  select: (id: ContactChannel['id']) => void
}

const PRIMARY_CHANNEL_ID = contactChannels[0].id

const ContactChannelContext = createContext<ContactChannelValue | null>(null)

export function ContactChannelProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<ContactChannel['id']>(PRIMARY_CHANNEL_ID)
  const [hasChosen, setHasChosen] = useState(false)

  const select = useCallback((id: ContactChannel['id']) => {
    setActiveId(id)
    setHasChosen(true)
    trackEvent({ name: 'select_area', params: { area: id } })
  }, [])

  const value = useMemo<ContactChannelValue>(
    () => ({
      active: contactChannels.find((channel) => channel.id === activeId) ?? contactChannels[0],
      hasChosen,
      select,
    }),
    [activeId, hasChosen, select],
  )

  return <ContactChannelContext.Provider value={value}>{children}</ContactChannelContext.Provider>
}

export function useContactChannel(): ContactChannelValue {
  const value = useContext(ContactChannelContext)
  if (!value) {
    throw new Error('useContactChannel debe usarse dentro de ContactChannelProvider')
  }
  return value
}
