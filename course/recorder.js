'use strict';

const recordingLimitMs = 90000;
let speakingSession = null;

function disposeSpeakingSession() {
  const session = speakingSession;
  speakingSession = null;
  if (!session) return;
  clearTimeout(session.timer);
  session.stream?.getTracks().forEach(track => track.stop());
  if (session.url) URL.revokeObjectURL(session.url);
}

function updateSpeakingScope(pointId) {
  if (speakingSession && speakingSession.pointId !== pointId) disposeSpeakingSession();
}

function speakingControls() {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    return '<p>此瀏覽器無法在本頁錄音。可直接依下方準則自評。</p>';
  }
  const {status, url, message} = speakingSession || {};
  const recording = status === 'recording';
  const busy = ['requesting', 'stopping'].includes(status);
  return `<div class="row">
    <button data-recording="${recording ? 'stop' : 'start'}" ${busy ? 'disabled' : ''}>${recording ? '停止錄音' : '開始錄音'}</button>
    ${url ? '<button data-recording="discard">刪除錄音</button>' : ''}
  </div>
  <p role="status">${esc(message || '錄音最多 90 秒，離開本知識點後清除。')}</p>
  ${url ? `<audio controls aria-label="口說錄音回聽" src="${esc(url)}"></audio>` : ''}`;
}

function refreshSpeakingControls() {
  const panel = document.getElementById('course-recorder');
  if (panel) panel.innerHTML = speakingControls();
}

function stopSpeakingRecording(session) {
  if (session?.recorder?.state !== 'recording') return;
  clearTimeout(session.timer);
  session.duration = performance.now() - session.startedAt;
  session.status = 'stopping';
  session.message = '正在準備回聽。';
  session.recorder.stop();
  session.stream.getTracks().forEach(track => track.stop());
  refreshSpeakingControls();
}

async function startSpeakingRecording(pointId) {
  disposeSpeakingSession();
  const session = {pointId, status: 'requesting', message: '等待麥克風授權。'};
  speakingSession = session;
  refreshSpeakingControls();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({audio: true});
    if (speakingSession !== session) {
      stream.getTracks().forEach(track => track.stop());
      return;
    }
    session.stream = stream;
    const recorder = new MediaRecorder(stream);
    const chunks = [];
    session.recorder = recorder;
    recorder.addEventListener('dataavailable', event => {
      if (event.data.size) chunks.push(event.data);
    });
    recorder.addEventListener('stop', () => {
      clearTimeout(session.timer);
      stream.getTracks().forEach(track => track.stop());
      if (speakingSession !== session || session.status === 'error') return;
      session.status = 'ready';
      if (chunks.length && (session.duration ?? Infinity) >= 250) {
        session.url = URL.createObjectURL(new Blob(chunks, {type: recorder.mimeType}));
        session.message = '可回聽本次錄音，並依下方準則自評。';
      } else {
        session.message = '未錄到可播放的聲音。請再錄一段稍長的回答。';
      }
      refreshSpeakingControls();
    });
    recorder.addEventListener('error', () => speakingRecordingFailed(session));
    session.startedAt = performance.now();
    recorder.start(100);
    session.status = 'recording';
    session.message = '正在錄音。';
    session.timer = setTimeout(() => stopSpeakingRecording(session), recordingLimitMs);
    refreshSpeakingControls();
  } catch {
    speakingRecordingFailed(session);
  }
}

function speakingRecordingFailed(session) {
  if (speakingSession !== session) return;
  clearTimeout(session.timer);
  session.status = 'error';
  session.stream?.getTracks().forEach(track => track.stop());
  session.message = '無法使用麥克風。請確認權限，或直接依準則自評。';
  refreshSpeakingControls();
}
