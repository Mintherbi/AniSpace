export default ({command}) => ({
  publicDir: command === 'serve' ? 'public' : false
})
