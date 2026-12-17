'use client'

import { createContext, type ReactNode } from 'react'

export const DisplayNameContext = createContext<string | null>(null)

type DisplayNameProviderProps = {
  displayName: string | null
  children: ReactNode
}

export function DisplayNameProvider({ displayName, children }: DisplayNameProviderProps) {
  return <DisplayNameContext.Provider value={displayName}>{children}</DisplayNameContext.Provider>
}
