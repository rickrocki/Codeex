import {test} from 'node:test'
import assert from 'node:assert/strict'
import {matchSuggestion,hasFiles,chipImage} from '../src/composer.js'
test('accept only suggestions for the newest assistant answer',()=>{
 const proposal={text:'  查看表格 ',seq:12}
 const answer={seq:12,role:'assistant'}
 assert.equal(matchSuggestion(proposal,[answer]),'查看表格')
 for (const rows of [[],[answer,{seq:13,role:'assistant'}],[{seq:12,role:'user'}]]) assert.equal(matchSuggestion(proposal,rows),'')
 assert.equal(matchSuggestion({pending:true},[answer]),'')
})
test('file targets leave tab moves and text drags alone',()=>{
 assert.equal(hasFiles({dataTransfer:{types:['text/plain']}}),false)
 assert.equal(hasFiles({dataTransfer:{types:['Files','text/uri-list']}}),true)
 assert.equal(hasFiles({}),false)
})
test('an undecodable preview does not block sending the original',async()=>{
 assert.equal(await chipImage(new Blob(['invalid'])),'')
})
