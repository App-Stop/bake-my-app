import { useState } from 'react'
import { BakeryDecorations } from '../components/BakeryBackdrop'
import { setDemoBrand, useDemoBrand } from '../landing/demo/demoBrand'
import { useModals } from '../landing/useModals'
import { readableTextOn } from '../lib/color'
import { readSavedContact } from '../lib/savedContact'
import { track } from '../lib/track'
import { OnboardingScreen } from './OnboardingScreen'

/** Shop setup for the public demos, independent of the bakery owner panel. */
export function DemoOnboardingPage() {
  const brand = useDemoBrand()
  const { openDemoPicker } = useModals()
  const [state, setState] = useState(() => {
    const contact = readSavedContact()
    return {
      shop: { name: contact.businessName, email: contact.email, phone: contact.phone, logo: brand.logo },
      brandColor: brand.color,
    }
  })
  const actions = {
    updateShop: (patch) => setState((previous) => ({ ...previous, shop: { ...previous.shop, ...patch } })),
    setBrandColor: (brandColor) => setState((previous) => ({ ...previous, brandColor })),
  }
  const continueToDemos = () => {
    track('demo_launched')
    setDemoBrand({
      ...state,
      shop: { ...state.shop, name: state.shop.name.trim(), email: state.shop.email.trim(), phone: state.shop.phone.trim() },
    })
    openDemoPicker()
  }
  const brandVars = {
    '--brand': state.brandColor,
    '--brand-light': `color-mix(in oklab, ${state.brandColor} 10%, white)`,
    '--on-brand': readableTextOn(state.brandColor),
  }

  return (
    <div className="setup-page-shell brand-scope relative min-h-dvh overflow-hidden bg-primary-light" style={brandVars}>
      <BakeryDecorations setup />
      <main className="relative z-10 min-w-0">
        <OnboardingScreen state={state} actions={actions} onContinue={continueToDemos} />
      </main>
    </div>
  )
}
