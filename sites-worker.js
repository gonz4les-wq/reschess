// Serves the built single-page app from the Sites static assets binding.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request)
  },
}
