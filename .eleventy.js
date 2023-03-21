let markdownIt = require('markdown-it')
let implicitFigures = require('markdown-it-implicit-figures')
let blockEmbedPlugin = require('markdown-it-block-embed')
let html5Embed = require('markdown-it-html5-embed')
let frame = require('markdown-it-iframe')
let gitlabReleases = require('./plugins/gitlabRelease.js')
var flatten = require('flat')
const featureTable = require('./plugins/featureTable.js')

module.exports = function (eleventyConfig) {

  eleventyConfig.addPlugin(gitlabReleases)
  eleventyConfig.addPlugin(featureTable)

  eleventyConfig.addPassthroughCopy({ 'static/css': 'css' })
  eleventyConfig.addPassthroughCopy({ 'static/js': 'js' })
  eleventyConfig.addPassthroughCopy({ 'static/admin': 'admin' })
  eleventyConfig.addPassthroughCopy({ 'static/images': 'images' })
  eleventyConfig.addPassthroughCopy({ 'static/font': 'font' })
  eleventyConfig.addPassthroughCopy({ 'static/images/favicons': '/' })


  // packages for markdown
  let markdownLib = markdownIt({ html: true })
    .use(implicitFigures, {
      dataType: false, // <figure data-type="image">, default: false
      figcaption: false, // <figcaption>alternative text</figcaption>, default: false
      tabindex: true, // <figure tabindex="1+n">..., default: false
      link: true, // <a href="img.png"><img src="img.png"></a>, default: false
    })
    .use(frame)
    .use(blockEmbedPlugin, {
      containerClassName: 'video-embed',
      outputPlayerSize: false,
    })
    .use(html5Embed, {
      html5embed: {
        useImageSyntax: true, // Enables video/audio embed with ![]() syntax (default)
        useLinkSyntax: true, // Enables video/audio embed with []() syntax
      },
    })
  eleventyConfig.setLibrary('md', markdownLib)

  eleventyConfig.addFilter('markdownify', (value) => markdownLib.render(value))

  eleventyConfig.addFilter('showAvailableMeta', function (value) {
    return propertiesToArray(value)
  })

  eleventyConfig.addFilter('fulldate', (value) => {
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
    const date = new Date(value)
    if (isNaN(date)) return value
    return Intl.DateTimeFormat('en-GB', options).format(date)
  })

  return {
    dir: {
      input: 'views',
      output: 'public',
      includes: '_includes',
    },
  }
}

function propertiesToArray(value) {
  let stuff = flatten(value, { maxDepth: 10 })
  let content = ''
  for (var key in stuff) {
    content += `<section><div class="meta">${key}</div><div class="value">${
      stuff[key] != null ? stuff[key] : ''
    }</div></section>`
  }
  return content
}
