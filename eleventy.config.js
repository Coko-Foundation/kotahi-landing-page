const blockEmbedPlugin = require('markdown-it-block-embed')
const frame = require('markdown-it-iframe')
const flatten = require('flat')
const featureTable = require('./plugins/featureTable.js')
const gitlabreleases = require('./plugins/gitlabreleases.js')
const html5Embed = require('markdown-it-html5-embed')
const implicitFigures = require('markdown-it-implicit-figures')
const markdownIt = require('markdown-it')

module.exports = function (eleventyConfig) {
  // plugins

  eleventyConfig.addPlugin(gitlabreleases, {
    // gitlaburl: 'https://gitlab.coko.foundation',
    // gitlabprojectid: '373',
    // gitlabgroup: 'kotahi',
    // gitlabproject: 'kotahi',
  })

  eleventyConfig.addPlugin(featureTable)

  // files copy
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
      input: 'src',
      output: 'public',
      includes: 'layouts',
      data: 'data',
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
