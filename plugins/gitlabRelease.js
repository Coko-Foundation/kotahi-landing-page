const axios = require('axios')
const config = require('../views/_data/releasesData.js')
const Cache = require('@11ty/eleventy-cache-assets')

module.exports = async function (eleventyConfig) {
  eleventyConfig.addGlobalData('gitlabReleases', async (collection) => {
    const response = await axios
      .get(
        `${config.releaseApi.gitlaburl}/api/v4/projects/${config.releaseApi.projectId}/releases/`,
        {
          method: 'GET',
          mode: 'cors',
          headers: process.env['RELEASETOKEN']
            ? `PRIVATE-TOKEN ${process.env['RELEASETOKEN']}`
            : '',
        }
      )
      .then((response) => {
        // console.log(response.data)
        let urlregex = /\]\(\/uploads/g

        response.data.forEach((entry) => {
          entry.description.description = response.data.description.replace(
            urlregex,
            `](${config.releaseApi.gitlaburl}/uploads`
          )
        })

        return response.data
      })
      .catch((error) => {
        console.error(error)
      })
    return response ? response : []
  })
}
