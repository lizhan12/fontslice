const fs = require('fs');
const path = require('path');
const fontnik = require('fontnik');

// 字体路径（请替换为你自己的字体文件）
const fontPath = './AlimamaShuHeiTi-Bold.ttf';

// 每组的 Unicode 范围大小
const RANGE_SIZE = 256;

// 最大 Unicode 范围（可根据需要调整）
const MAX_UNICODE = 65535;

// 读取字体文件
const fontBuffer = fs.readFileSync(fontPath);

// 从字体路径提取字体名称并创建对应目录
const fontName = path.basename(fontPath, path.extname(fontPath));
const outputDir = `./${fontName}`;

// 自动创建字体名称对应的目录
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
  console.log(`📁 Created directory: ${outputDir}`);
}

// 批量切片
function sliceRange(start, end) {
  fontnik.range({ font: fontBuffer, start, end }, (err, pbf) => {
    if (err) {
      console.error(`❌ 切片失败: ${start}-${end}`, err);
      return;
    }
    const filename = path.join(outputDir, `${start}-${end}.pbf`);
    fs.writeFileSync(filename, pbf);
    console.log(`✅ 生成完成: ${filename}`);
  });
}

// 循环切片
for (let start = 0; start < MAX_UNICODE; start += RANGE_SIZE) {
  const end = Math.min(start + RANGE_SIZE - 1, MAX_UNICODE);
  sliceRange(start, end);
}