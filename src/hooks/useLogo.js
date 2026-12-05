import { useCallback, useEffect, useId, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useRealtimeRefresh } from './useRealtimeRefresh'

export const LOGO_POR_DEFECTO = '/logo.jpg'
export const NOMBRE_POR_DEFECTO = 'Feria de Informática'
export const SUBTITULO_POR_DEFECTO = 'Gaming Edition'

const POR_DEFECTO = {
  logo: LOGO_POR_DEFECTO,
  nombre: NOMBRE_POR_DEFECTO,
  subtitulo: SUBTITULO_POR_DEFECTO,
}

/**
 * Identidad del evento (logo, nombre y subtítulo) editable desde el panel de
 * administrador. Se guarda en la fila key = 'estado' de la tabla config
 * (columnas logo_url, nombre_feria, subtitulo_feria). Si una columna está
 * vacía se usan los valores por defecto. Se actualiza en tiempo real.
 */
export function useBranding() {
  const [branding, setBranding] = useState(POR_DEFECTO)
  const channelId = useId()

  const cargar = useCallback(async () => {
    const { data, error } = await supabase
      .from('config')
      .select('logo_url, nombre_feria, subtitulo_feria')
      .eq('key', 'estado')
      .maybeSingle()
    if (error) return
    setBranding({
      logo: data?.logo_url || LOGO_POR_DEFECTO,
      nombre: data?.nombre_feria?.trim() || NOMBRE_POR_DEFECTO,
      // Un subtítulo vacío ('') es válido: significa "sin subtítulo"
      subtitulo: data?.subtitulo_feria ?? SUBTITULO_POR_DEFECTO,
    })
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  useRealtimeRefresh('branding-' + channelId, ['config'], cargar)

  return branding
}

/** Atajo para componentes que solo necesitan el logo. */
export function useLogo() {
  return useBranding().logo
}
