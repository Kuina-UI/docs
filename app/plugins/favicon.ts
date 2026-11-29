/** Prefix the Docus favicon with the app base URL, as Docus links `/favicon.ico` from the domain root. */
export default defineNuxtPlugin(() => {
  const { resolvePublicFileUrl } = usePublicFileUrl()

  updateAppConfig({
    header: {
      logo: {
        favicon: resolvePublicFileUrl('/favicon.ico'),
      },
    },
  })
})
