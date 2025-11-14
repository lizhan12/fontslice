# Font Slicing Tool

This project is a Node.js application designed to slice TTF font files into smaller PBF (Protocol Buffer Format) chunks for web usage. It uses the [fontnik](https://github.com/mapbox/fontnik) library to convert TTF fonts to SDF (Signed Distance Field) protocol buffers that can be used with tools like Mapbox GL.

## Project Structure

- `AlimamaShuHeiTi-Bold.ttf`: The default font file (Alibaba's ShuHeiTi Bold)
- `start.js`: Main script that performs the font slicing operation
- `package.json`: Project configuration with dependencies

## How It Works

The script reads a TTF font file and slices it into multiple PBF files based on Unicode ranges. By default:
- Uses `AlimamaShuHeiTi-Bold.ttf` as the source font
- Processes Unicode characters from 0 to 65535
- Creates slices in groups of 256 characters
- Automatically creates an output directory named after the font file
- Outputs each slice as a `.pbf` file in the format `[start]-[end].pbf`

## Requirements

- Node.js 
  - Current version: v22.10.0

## Installation

1. Clone or download this repository
2. Install dependencies:
```bash
npm install
```

## Usage

1. Place your TTF font file in the project directory
2. Modify the `fontPath` variable in `start.js` to point to your font file:
```javascript
const fontPath = './your-font-file.ttf';
```
3. Run the script:
```bash
npm start
```
4. The sliced PBF files will be generated in a folder named after your font

## Configuration

You can adjust the following parameters in `start.js`:
- `RANGE_SIZE`: Number of Unicode characters per slice (default: 256)
- `MAX_UNICODE`: Maximum Unicode value to process (default: 65535)

## Dependencies

- [fontnik](https://github.com/mapbox/fontnik): A library for converting fonts to SDF protocol buffers

## License

This project is open source, but note that the included font file may have its own license terms. Please check the font's licensing before use.