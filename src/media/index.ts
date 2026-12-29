/** Telas dos projetos no ar, recodificadas a partir do site anterior. */
import erileaMp4 from './erilea.mp4'
import erileaWebm from './erilea.webm'
import erileaPoster from './erilea.webp'
import howlerMp4 from './howler.mp4'
import howlerWebm from './howler.webm'
import howlerPoster from './howler.webp'
import mesCertoMp4 from './mes-certo.mp4'
import mesCertoWebm from './mes-certo.webm'
import mesCertoPoster from './mes-certo.webp'

export const media: Record<string, { poster: string; webm: string; mp4: string }> = {
  'mes-certo': { poster: mesCertoPoster, webm: mesCertoWebm, mp4: mesCertoMp4 },
  howler: { poster: howlerPoster, webm: howlerWebm, mp4: howlerMp4 },
  erilea: { poster: erileaPoster, webm: erileaWebm, mp4: erileaMp4 },
}
