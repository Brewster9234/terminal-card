#!/usr/bin/env node
'use strict'

import boxen from 'boxen'
import chalk from 'chalk'

const intro = chalk.bold.blue('yo, i\'m brewer and i\'m the goat.\n\n')
const links = [
	{name: chalk.hex("#fff").bgHex("#839DA9")('github:'),url:'github.com/Brewster9234'},
	{name: chalk.hex("#fff").bgHex("#7B82AA")('linkedin:'),url:'https://www.linkedin.com/in/thomas-t-163191278/'},
]

const linkList = links.map((link) => `${link.name}${link.url}`).join("\n")

const options = {
	padding:1,
	margin:1,
	borderStyle:'round',
	borderColor:'#375574',
	title: 'brewer timmerman',
	titleAlignment: 'center',
}

console.log(boxen(intro + '\n' + linkList, options))

