const fs = require('fs');
const path = require('path');
const https = require('https');
const canvasImages = [
"https://thirtysixstudio.com/peppers/pepperA/1.png",
"https://thirtysixstudio.com/peppers/pepperA/2.png",
"https://thirtysixstudio.com/peppers/pepperA/3.png",
"https://thirtysixstudio.com/peppers/pepperA/4.png",
"https://thirtysixstudio.com/peppers/pepperA/5.png",
"https://thirtysixstudio.com/peppers/pepperA/6.png",
"https://thirtysixstudio.com/peppers/pepperA/7.png",
"https://thirtysixstudio.com/peppers/pepperA/8.png",
"https://thirtysixstudio.com/peppers/pepperA/9.png",
"https://thirtysixstudio.com/peppers/pepperA/10.png",
"https://thirtysixstudio.com/peppers/pepperA/11.png",
"https://thirtysixstudio.com/peppers/pepperA/12.png",
"https://thirtysixstudio.com/peppers/pepperA/13.png",
"https://thirtysixstudio.com/peppers/pepperA/14.png",
"https://thirtysixstudio.com/peppers/pepperA/15.png",
"https://thirtysixstudio.com/peppers/pepperA/16.png",
"https://thirtysixstudio.com/peppers/pepperA/17.png",
"https://thirtysixstudio.com/peppers/pepperA/18.png",
"https://thirtysixstudio.com/peppers/pepperA/19.png",
"https://thirtysixstudio.com/peppers/pepperA/20.png",
"https://thirtysixstudio.com/peppers/pepperA/21.png",
"https://thirtysixstudio.com/peppers/pepperA/22.png",
"https://thirtysixstudio.com/peppers/pepperA/23.png",
"https://thirtysixstudio.com/peppers/pepperA/24.png",
"https://thirtysixstudio.com/peppers/pepperA/25.png",
"https://thirtysixstudio.com/peppers/pepperA/26.png",
"https://thirtysixstudio.com/peppers/pepperA/27.png",
"https://thirtysixstudio.com/peppers/pepperA/28.png",
"https://thirtysixstudio.com/peppers/pepperA/29.png",
"https://thirtysixstudio.com/peppers/pepperA/30.png",
"https://thirtysixstudio.com/peppers/pepperA/31.png",
"https://thirtysixstudio.com/peppers/pepperA/32.png",
"https://thirtysixstudio.com/peppers/pepperA/33.png",
"https://thirtysixstudio.com/peppers/pepperA/34.png",
"https://thirtysixstudio.com/peppers/pepperA/35.png",
"https://thirtysixstudio.com/peppers/pepperA/36.png",
"https://thirtysixstudio.com/peppers/pepperA/37.png",
"https://thirtysixstudio.com/peppers/pepperA/38.png",
"https://thirtysixstudio.com/peppers/pepperA/39.png"
];

const saveDir = path.join(__dirname, 'public', 'images', 'pepperA');
if (!fs.existsSync(saveDir)) fs.mkdirSync(saveDir, { recursive: true });

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(`Failed to get '${url}' (${response.statusCode})`);
        return;
      }
      response.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err.message));
    });
  });
}

(async () => {
  for (let i = 0; i < canvasImages.length; i++) {
    const url = canvasImages[i];
    const filename = path.basename(url);
    const dest = path.join(saveDir, filename);
    try {
      console.log(`Downloading ${url}...`);
      await download(url, dest);
      console.log(`Saved to ${dest}`);
    } catch (err) {
      console.error(`Error downloading ${url}: ${err}`);
    }
  }
})();
