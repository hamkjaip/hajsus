import EventEmitter from './event-emitter';

const SUPPORTED_ALGORITHMS = new Set([
  'cwm_minotaurx',
  'cwm_yespower',
  'cwm_yespowerR16',
  'cwm_yespowerSUGAR',
  'cwm_yespowerADVC',
  'cwm_ghostrider',
  'cwm_power2B',
  'cwm_yescrypt',
  'cwm_yescryptR8',
  'cwm_yescryptR16',
  'cwm_yescryptR32'
]);

const LEGACY_ALGORITHM_MAP = {
  power2b: 'cwm_power2B',
  yespower: 'cwm_yespower',
  cpupower: 'cwm_yespower',
  cwm_power2b: 'cwm_power2B'
};

function normalizeAlgorithm(input) {
  const selected = (input || '').toString().trim();
  if (!selected) return 'cwm_minotaurx';
  if (SUPPORTED_ALGORITHMS.has(selected)) return selected;
  return LEGACY_ALGORITHM_MAP[selected] || 'cwm_minotaurx';
}

export default class Miner extends EventEmitter {
  constructor(options = {}) {
    super();
    this.options = options;
    this.client = null;
    this.socket = null;
    this.workers = [];
    this.callbacks = {};
    this.msgId = 1;
    this.connected = false;
    this.status = 'Idle';
    this.extraNonce1 = '';
    this.extraNonce2Size = 0;
    this.workerHashrates = [];
    this.job = null;
    this.jobGeneration = 0;
    this.difficulty = 0.01;
    this.stopping = false;

    const requestedThreads = Number(options.threads ?? options.workers ?? 1);
    this.threads = Number.isFinite(requestedThreads) && requestedThreads > 0
      ? Math.floor(requestedThreads)
      : 1;
    this.proxy = options.proxy || 'wss://technical-dasha-devdev-ccf19728.koyeb.app';
    this.algorithm = normalizeAlgorithm(options.algorithm);
  }

  setStatus(status) {
    this.status = status;
    this.emit('status', status);
  }

  connect() {
    try {
      this.setStatus('Connecting...');
      const { host, port } = this.options;
      const target = `${host}:${port}`;
      const wsUrl = `${this.proxy}/${btoa(target)}`;

      this.socket = new WebSocket(wsUrl);
      this.socket.binaryType = 'arraybuffer';

      this.socket.onopen = () => {
        this.stopping = false;
        this.connected = true;
        this.setStatus('Connected');
        this.emit('connect');
        this.startStratum();
      };

      this.socket.onmessage = (event) => {
        this.handleMessage(event.data);
      };

      this.socket.onerror = (error) => {
        this.setStatus('Error');
        this.emit('error', error);
      };

      this.socket.onclose = () => {
        const wasStopping = this.stopping;
        this.connected = false;
        this.stopping = false;

        if (wasStopping) {
          this.setStatus('Idle');
          return;
        }

        this.setStatus('Disconnected');
        this.emit('close');
        this.terminateWorkers();
      };
    } catch (error) {
      this.emit('error', error);
    }
  }

  handleMessage(data) {
    let message = data;

    if (data instanceof ArrayBuffer) {
      message = new TextDecoder('utf-8').decode(data);
    }

    message.split('\n').forEach((line) => {
      if (!line.trim()) return;

      try {
        const payload = JSON.parse(line);
        this.processStratumMessage(payload);
      } catch {
        // Ignore non-JSON proxy frames.
      }
    });
  }

  processStratumMessage(message) {
    if (message.id !== null && this.callbacks[message.id]) {
      this.callbacks[message.id](message);
      delete this.callbacks[message.id];
      return;
    }

    if (message.id !== null && message.result && Array.isArray(message.result)) {
      if (message.result.length >= 2 && typeof message.result[1] === 'string') {
        this.extraNonce1 = message.result[1];
        this.extraNonce2Size = message.result[2] || 4;
        this.emit('subscribe', {
          extraNonce1: this.extraNonce1,
          extraNonce2Size: this.extraNonce2Size
        });
      }
    }

    if (message.method === 'mining.set_difficulty') {
      this.difficulty = message.params?.[0] || this.difficulty;
      this.emit('difficulty', this.difficulty);
      return;
    }

    if (message.method === 'mining.notify') {
      const params = message.params || [];

      this.job = {
        extraNonce1: this.extraNonce1,
        extraNonce2Size: this.extraNonce2Size,
        miningDiff: this.difficulty || 0.01,
        jobId: params[0],
        prevhash: params[1],
        coinb1: params[2],
        coinb2: params[3],
        merkle_branch: params[4],
        version: params[5],
        nbits: params[6],
        ntime: params[7],
        clean_jobs: params[8],
        nonce: 0,
        arg: '0607'
      };

      this.setStatus('Mining');
      this.emit('job', this.job);
      this.notifyWorkers(this.job);
    }
  }

  sendJson(method, params) {
    if (!this.connected || !this.socket) {
      return;
    }

    const id = this.msgId++;
    this.socket.send(`${JSON.stringify({ id, method, params })}\n`);
    return id;
  }

  startStratum() {
    this.sendJson('mining.subscribe', ['kansi/1.0']);

    setTimeout(() => {
      this.sendJson('mining.authorize', [this.options.worker, this.options.password]);
    }, 1000);
  }

  start() {
    this.workerHashrates = new Array(this.threads).fill(0);
    this.connect();
  }

  stop() {
    this.jobGeneration++;
    this.stopping = true;

    if (this.socket) {
      const socket = this.socket;
      this.socket = null;
      socket.close();
    }

    this.connected = false;
    this.terminateWorkers();
    this.workerHashrates = [];
    this.setStatus('Idle');
  }

  terminateWorkers() {
    this.workers.forEach((worker) => worker.terminate());
    this.workers = [];
  }

  createWorker(index, job, generation) {
    const workerUrl = new URL(`${import.meta.env.BASE_URL}miner.worker.js`, window.location.origin).toString();

    if (generation !== this.jobGeneration || !this.connected) {
      return;
    }

    const worker = new Worker(workerUrl);

    worker.onmessage = (event) => {
      this.handleWorkerMessage(event, index);
    };

    worker.onerror = (error) => {
      this.emit('error', error);
    };

    this.workers.push(worker);
    worker.postMessage({
      algo: this.algorithm,
      work: job
    });
  }

  handleWorkerMessage(event, workerIndex = 0) {
    const data = event.data;

    if (data.type === 'hashrate') {
      this.workerHashrates[workerIndex] = (data.value || 0) * 1000;
      const total = this.workerHashrates.reduce((sum, value) => sum + value, 0);
      this.emit('hashrate', total);
      return;
    }

    if (data.type === 'submit' || data.type === 'share') {
      if (data.hashrate) {
        this.workerHashrates[workerIndex] = (data.hashrate || 0) * 1000;
        const total = this.workerHashrates.reduce((sum, value) => sum + value, 0);
        this.emit('hashrate', total);
      }

      this.submitShare(data.data || data.share);
    }
  }

  submitShare(share) {
    if (!share) {
      return;
    }

    this.sendJson('mining.submit', [
      this.options.worker,
      share.job_id,
      share.extranonce2,
      share.ntime,
      share.nonce
    ]);

    this.emit('found_share');
  }

  notifyWorkers(job) {
    this.terminateWorkers();
    const generation = ++this.jobGeneration;

    for (let index = 0; index < this.threads; index += 1) {
      this.createWorker(index, job, generation);
    }
  }
}
