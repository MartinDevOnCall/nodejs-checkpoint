const fs = require('node:fs/promises');
const path = require('node:path');

async function main() {
  const welcome = path.join(__dirname, 'welcome.txt');
  const hello = path.join(__dirname, 'hello.txt');
  await fs.writeFile(welcome, 'Hello Node', 'utf8');
  // The exercise names a different file for reading. Seed it only on first use.
  try {
    await fs.copyFile(welcome, hello, fs.constants.COPYFILE_EXCL);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
  }
  console.log(await fs.readFile(hello, 'utf8'));
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
