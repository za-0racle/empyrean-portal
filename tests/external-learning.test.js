import test from 'node:test'
import assert from 'node:assert/strict'
import { youtubeVideoId,youtubeEmbedUrl,meetingUrl } from '../src/services/externalLearning.js'
test('valid YouTube links produce a privacy-enhanced embed',()=>{
 const id='dQw4w9WgXcQ'
 for (const url of [`https://www.youtube.com/watch?v=${id}`,`https://youtu.be/${id}`,`https://www.youtube.com/embed/${id}`,`https://www.youtube-nocookie.com/embed/${id}`]) { assert.equal(youtubeVideoId(url),id);assert.equal(youtubeEmbedUrl(url),`https://www.youtube-nocookie.com/embed/${id}`) }
})
test('YouTube links reject lookalike hosts, unsafe URLs and invalid identifiers',()=>{
 for (const url of ['https://youtube.com.evil.test/watch?v=dQw4w9WgXcQ','http://youtu.be/dQw4w9WgXcQ','https://youtu.be/short','https://youtube.com@evil.test/watch?v=dQw4w9WgXcQ','javascript:alert(1)']) assert.equal(youtubeEmbedUrl(url),null)
})
test('meeting validation only accepts HTTPS provider hostnames',()=>{
 assert.equal(meetingUrl('https://us02web.zoom.us/j/123','zoom'),'https://us02web.zoom.us/j/123')
 assert.equal(meetingUrl('https://meet.google.com/abc-defg-hij','google_meet'),'https://meet.google.com/abc-defg-hij')
 for (const url of ['https://zoom.us.evil.test/j/1','http://zoom.us/j/1','https://zoom.us@evil.test/j/1','https://meet.google.com.evil.test/x']) assert.equal(meetingUrl(url,'zoom'),null)
})
