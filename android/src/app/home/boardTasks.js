const {confirmInterruptedSend} = require('../../chat/send/confirmInterruptedSend');

// Use the same uploads and file mentions as the chat composer without mounting a chat.
async function contentForTask(api, task, read) {
  const {clientMessageId, files, attachments, limits} = task;
  const mentions = [];
  for (const file of files) {
    const {createUploadTransferId, uploadFileToHost} = read(2437);
    const {prepareUploadSource, releaseUploadSource} = read(2444);
    const transferId = createUploadTransferId();
    try {
      const uri = await prepareUploadSource(transferId, file.uri);
      const {path} = await uploadFileToHost(api, {uri, name:file.name}, {transferId});
      const mention = read(1782).formatFileMention({path, kind:'file'});
      if (!mention) throw new Error('无法引用上传的文件');
      mentions.push(mention);
    } finally {
      await releaseUploadSource(transferId).catch(() => {});
    }
  }
  let parts = [];
  if (attachments.length) {
    const {fs} = read(1092).default;
    const images = await read(2555).stageAttachments(attachments, limits,
      path => fs.readFile(path, 'base64'), undefined, async path => Number((await fs.stat(path))?.size) || 0, clientMessageId);
    parts = await read(2435).buildImageParts(api, images, {inline:false, progressKey:clientMessageId});
  }
  const text = [mentions.join(' '), task.text.trim()].filter(Boolean).join('\n');
  return {text, content:read(1475).composeUserContent(parts, text)};
}

async function submitBoardTask(composer, task, created, read = globalThis.__r) {
  const {api, target, copySettings} = composer;
  const {clientMessageId, attachments} = task;
  const {cwd, workspaceId, deviceId} = target;
  // Freeze the selections before the first await. The next draft can use another host.
  copySettings(clientMessageId, deviceId);
  const agentPreset = read(2494).takePendingAgentPreset(api.session, clientMessageId);
  const permission = read(1486).takePendingNewSessionPermission(api.session, clientMessageId);
  const models = read(2965);
  const {sessionId} = await api.newSession({cwd:cwd || undefined, workspaceId, ...(agentPreset && {agentPreset})});
  created(sessionId);
  if (permission) await api.send(sessionId, '/permission ' + permission);
  await read(1487).applyPendingNewSessionTeam(api, sessionId, clientMessageId, error => { throw error; });
  const modelSelection = models.seedPendingNewSessionModel(api.session, sessionId, clientMessageId);
  await models.applyPendingNewSessionModel(api, sessionId, clientMessageId);
  const {text, content} = await contentForTask(api, task, read);
  const delivery = read(2440);
  const entry = delivery.inflightOutboxInput({command:text.startsWith('/'), clientMessageId,
    deviceId:read(1457).sessionDeviceId(api.session), sessionId, text, attachments, modelSelection});
  const {beginInflightOutboxEntry, settleInflightOutboxEntry:settle} = read(507);
  if (entry) await beginInflightOutboxEntry(entry, Date.now());
  try {
    await api.sendContent(sessionId, content, clientMessageId, undefined, modelSelection, target);
  } catch (error) {
    if (!entry) throw error;
    if (delivery.parksInOutbox(error) || error?.code === 'response-unknown') {
      // A lost acknowledgement must not cause a second new session on retry.
      const delivered = sessionId.startsWith('codex-')
        ? await confirmInterruptedSend(api, entry, settle)
        : await settle(clientMessageId, 'unknown');
      if (delivered !== 'delivered') return 'queued';
    } else {
      await settle(clientMessageId, 'failed');
      throw error;
    }
  }
  if (entry) await settle(clientMessageId, 'delivered').catch(() => {});
  return 'sent';
}

function useBoardTasks(React, composer, refresh) {
  const [submissions, setSubmissions] = React.useState([]);
  const [arrival, setArrival] = React.useState(null);
  React.useEffect(() => {
    if (!arrival) return;
    const timer = setTimeout(() => setArrival(null), 1200);
    return () => clearTimeout(timer);
  }, [arrival]);
  const {target, api, draftKey, workspaceLabel} = composer;
  function send(files, setFiles, limits) {
    const read = globalThis.__r;
    const drafts = read(2416);
    const media = read(2530);
    const {showToast} = read(1204);
    const text = drafts.draftTextOf(draftKey);
    const attachments = media.attachmentsOf(draftKey);
    if (!text.trim() && !files.length && !attachments.length) return;
    if (!target || !api) return showToast({text:'请选择已连接的电脑', tone:'warn'});
    const startedAt = Date.now();
    const id = 'mobile-' + startedAt + '-' + Math.random().toString(36).slice(2, 10);
    const title = text.trim().replace(/\s+/g, ' ').slice(0, 100) || files[0]?.name || '图片';
    const job = {id, startedAt, title, deviceId:target.deviceId, workspace:workspaceLabel, workspaceId:target.workspaceId};
    setSubmissions(list => [...list, job]);
    setArrival(id);
    drafts.writeDraft(draftKey, '');
    media.writeAttachments(draftKey, []);
    setFiles([]);
    read(1209).playHaptic('send');
    read(2).Keyboard.dismiss();
    const update = patch => setSubmissions(list => list.map(item => item.id === id ? {...item, ...patch} : item));
    return submitBoardTask(composer, {clientMessageId:id, files, attachments, limits, text},
      sessionId => update({sessionId})).then(result => {
        update({sentAt:Date.now()});
        if (result === 'queued') showToast({text:'消息待送达，将自动重试'});
        refresh(target.deviceId);
      }, error => {
        setSubmissions(list => list.filter(item => item.id !== id));
        drafts.updateDraft(draftKey, current => [current, text].filter(Boolean).join('\n'));
        if (attachments.length) media.writeAttachments(draftKey, [...media.attachmentsOf(draftKey), ...attachments]);
        if (files.length) setFiles(current => [...current, ...files]);
        showToast({text:error?.message || '任务发送失败', tone:'warn'});
      });
  }
  return {send, submissions, setSubmissions, arrival};
}

module.exports = {useBoardTasks, submitBoardTask};
