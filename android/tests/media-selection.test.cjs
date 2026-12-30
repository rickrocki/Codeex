const assert = require('node:assert/strict');
const {test} = require('node:test');
const H = require('../runtime/hermes');

function load(factory, deps = []) {
  const mod = {exports: {}};
  const runtime = {...H, globalValue: key => key === 'HermesInternal'
    ? {concat: String.prototype.concat} : H.globalValue(key)};
  factory(runtime)(globalThis, id => deps[id], null, null, mod, mod.exports, deps.map((_, i) => i));
  return mod.exports;
}

const media = load(require('../src/files/normalizeImageMediaType.1854'));
const photo = {uri: 'file:///sample.jpg', type: 'image/jpeg'};
const video = {uri: 'file:///clip.mp4', type: 'video/mp4', fileName: 'clip.mp4'};

async function select(result) {
  const photos = [], files = [];
  const {useChatMedia} = load(require('../src/chat/media/useChatMedia.2573'), [
    {default: value => value}, load(require('../src/vendor/react-native/asyncGeneratorStep.0347')),
    {useCallback: fn => fn}, {useDialog: () => ({notice: assert.fail})},
    {beginActionWork: () => () => {}},
    {beginMediaTrace() {}, mediaTraceMark() {}, mediaTracePhase() {}},
    {photoPickerCompression: () => ({}), pickPhotosIntoDraft({assets}) {
      photos.push(...assets);
      return {accepted: assets.length, prepared: {failed: 0, compressedFallback: 0}};
    }},
    {t: key => key}, {}, {}, {withImagePickerLock: fn => fn()},
    {launchImageLibrary: async () => result}, {errMsg: error => {throw error;}},
    media, {getRawPhotoSend: () => false},
  ]);
  const {pickImage} = useChatMedia({
    limitsRef: {current: media.DEFAULT_IMAGE_LIMITS}, isSending: () => false,
    getAttachments: () => [], setError: msg => {if (msg) assert.fail(msg);},
  });
  await pickImage(batch => files.push(batch));
  return {photos, files};
}

test('picking photos never invokes the file handler, even for one image', async () => {
  for (const assets of [[photo], [photo, {...photo, uri: 'file:///second.jpg'}]]) {
    assert.deepEqual(await select({assets}), {photos: assets, files: []});
  }
  assert.deepEqual(await select({didCancel: true}), {photos: [], files: []});
});

test('mixed selection forwards only videos and keeps the images in the draft', async () => {
  const files = [[{name: video.fileName, uri: video.uri}]];
  assert.deepEqual(await select({assets: [photo, video]}), {photos: [photo], files});
  assert.deepEqual(await select({assets: [video]}), {photos: [], files});
});
