const puppeteer = require('puppeteer-core');
const { PuppeteerScreenRecorder } = require('puppeteer-screen-recorder');
const path = require('path');
const os = require('os');
const fs = require('fs');

// 1. Helper function to locate the local browser executable automatically
function getChromePath() {
  const platform = os.platform();
  if (platform === 'win32') {
    const paths = [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
    ];
    return paths.find(fs.existsSync);
  } else if (platform === 'darwin') {
    const paths = [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
    ];
    return paths.find(fs.existsSync);
  } else {
    // Linux defaults
    const paths = ['/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium'];
    return paths.find(fs.existsSync);
  }
}

// 2. Parse Command Line Arguments / Flags
const args = process.argv.slice(2);
const config = {
  url: '',
  output: 'output.mp4',
  mode: 'step',     // 'step' or 'smooth'
  duration: 30,     // Total video duration limit (seconds)
  width: 1920,
  height: 1080,
  executablePath: getChromePath() // Default path resolved from OS
};

// Simple Flag Parser
args.forEach(arg => {
  if (arg.startsWith('--url=')) config.url = arg.split('=')[1];
  if (arg.startsWith('--out=')) config.output = arg.split('=')[1];
  if (arg.startsWith('--mode=')) config.mode = arg.split('=')[1]; // step | smooth
  if (arg.startsWith('--duration=')) config.duration = parseInt(arg.split('=')[1], 10);
  if (arg.startsWith('--chrome=')) config.executablePath = arg.split('=')[1]; // Override flag
});

// Convert relative path to file:// URL if it points to a local file
if (config.url && !config.url.startsWith('http://') && !config.url.startsWith('https://')) {
  config.url = 'file://' + path.resolve(config.url);
}

if (!config.url) {
  console.error('❌ Error: Missing --url flag.');
  console.log('Usage: node record-page.js --url=presentation.html [--out=video.mp4] [--mode=step|smooth] [--duration=30] [--chrome="path/to/chrome"]');
  process.exit(1);
}

if (!config.executablePath) {
  console.error('❌ Error: Could not auto-detect Google Chrome or Microsoft Edge executable.');
  console.error('Please pass the path manually using the --chrome="/your/path/to/chrome" flag.');
  process.exit(1);
}

(async () => {
  console.log(`🚀 Starting capture tool for: ${config.url}`);
  console.log(`🌐 Using Browser Executable: ${config.executablePath}`);
  console.log(`🎬 Mode: ${config.mode.toUpperCase()} | Duration: ${config.duration}s`);

  // 3. Launch puppeteer-core with local binary
  const browser = await puppeteer.launch({
    executablePath: config.executablePath,
    headless: true,
    args: [
      '--window-size=1920,1080',
      '--use-gl=angle',
      '--disable-gpu-sandbox',
      '--font-render-hinting=none',
      '--mute-audio'
    ]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: config.width, height: config.height, deviceScaleFactor: 1 });

  // 4. Initialize the Recorder Module
  const recorderConfig = {
    followNewTab: false,
    fps: 60,
    videoFrame: { width: config.width, height: config.height },
    aspectRatio: '16:9'
  };
  const recorder = new PuppeteerScreenRecorder(page, recorderConfig);

  // 5. Load the URL
  await page.goto(config.url, { waitUntil: 'networkidle2' });

  // Start video recording
  await recorder.start(config.output);
  console.log('🔴 Recording started...');

  // 6. Handle Scrolling Logic inside Page Context
  if (config.mode === 'smooth') {
    // Continuous smooth pixel-by-pixel scrolling over total duration
    await page.evaluate(async (totalDurationSec) => {
      await new Promise((resolve) => {
        const totalMs = (totalDurationSec - 2) * 1000; // Leave padding space at end
        const distancePerTick = 2; // Pixels per step
        const totalScrollHeight = document.body.scrollHeight - window.innerHeight;

        if (totalScrollHeight <= 0) return resolve();

        const intervalMs = totalMs / (totalScrollHeight / distancePerTick);

        const timer = setInterval(() => {
          window.scrollBy(0, distancePerTick);
          if ((window.innerHeight + window.scrollY) >= document.body.scrollHeight) {
            clearInterval(timer);
            resolve();
          }
        }, Math.max(intervalMs, 1));
      });
    }, config.duration);

  } else {
    // Mode: Step (Block by Block viewport jumps)
    await page.evaluate(async (totalDurationSec) => {
      // Find semantic container components to step through
      const sections = document.querySelectorAll('section, .slide, .scroll-block');
      const blocks = sections.length > 0 ? sections : Array.from(document.body.children).filter(el => el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE');

      if (blocks.length === 0) return;
      const delayPerBlock = ((totalDurationSec - 2) * 1000) / blocks.length;

      for (const block of blocks) {
        block.scrollIntoView({ behavior: 'smooth', block: 'start' });
        await new Promise(r => setTimeout(r, delayPerBlock));
      }
    }, config.duration);
  }

  // Brief pause at the final screen frame before saving
  await new Promise(r => setTimeout(r, 2000));

  // 7. Stop Recorder and Cleanup Environment
  await recorder.stop();
  await browser.close();

  console.log(`✅ Video saved successfully: ${path.resolve(config.output)}`);
})();
