const releaseApi = {
  gitlaburl: 'https://gitlab.coko.foundation', 
  projectId: '373',
  gitlabgroup: 'kotahi',
  gitlabproject: 'kotahi',
  token: process.env["$RELEASETOKEN"]
}

module.exports = {releaseApi}
