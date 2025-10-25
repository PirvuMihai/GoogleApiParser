PWD0 = process.cwd()

//overwrite in config
PORT   = 80
DOMAIN = 'localhost'

require('./config.js')

let a = process.argv

if (a.length == 2 || a?.[2] == 'server') {
	start_server()
} else {
	// parse cmdline
}

function start_server() {

	let express = require('express')
	let router  = require('./router')
	let mustache = require('mustache-express')

	let server = express()

	server.use(express.json())
	server.use('/api', router)
	server.engine('mustache', mustache())

	server.listen(PORT, DOMAIN, () => {
		console.log('The server is indeed listening.')
	})	

	server.get('/', function(req, res) {
	})

}
