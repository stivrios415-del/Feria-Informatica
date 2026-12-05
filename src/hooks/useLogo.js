import { useCallback, useEffect, useId, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useRealtimeRefresh } from './useRealtimeRefresh'

export const LOGO_POR_DEFECTO = '/logo.jpg'

/**
 * Devuelve la URL del logo actual. El admin puede cambiarlo desde el panel;
 * la URL se guarda en config.logo_url (fila key = 'estado'). Si no hay logo
 * personalizado, se usa /logo.jpg. Se actualiza en tiempo real.
 */
export function useLogo() {
  const [logo, setLogo] = useState(LOGO_POR_DEFECTO)
  const channelId = useId()

  const cargar = useCallback(async () => {
    const { data, error } = await supabase
      .from('config')
      .select('logo_url')
      .eq('key', 'estado')
      .maybeSingle()
    if (error) return
    setLogo(data?.logo_url || LOGO_POR_DEFECTO)
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  useRealtimeRefresh('logo-' + channelId, ['config'], cargar)

  return logo
}
