# 日本停留天數計算機 | Japan Stay Duration Calculator

A bilingual web application to help Taiwan passport holders track their visa-free stays in Japan and ensure compliance with immigration regulations.

## 📋 Features

### Core Functionality
- **Multi-trip Tracking**: Add and manage multiple Japan trips with entry/exit dates
- **Temporary Exit Handling**: Track periods when you left Japan to visit other countries during your stay
- **Smart Calculations**: Automatically calculate days used within any rolling 365-day period
- **Visual Indicators**: Color-coded warnings (green/yellow/red) based on usage levels
- **Bilingual Interface**: Toggle between Traditional Chinese (繁體中文) and English
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Local Storage**: Your trip data is saved automatically in your browser

### Regulations Covered
- ✓ Maximum 90 days per single visit
- ✓ Maximum 180 days total within any 365-day period
- ✓ Automatic calculation of net days (excluding temporary exits)

## 🚀 Getting Started

### Installation
No installation required! Simply open `index.html` in any modern web browser.

### Files Included
```
japan-stay-calculator/
├── index.html          # Main HTML structure
├── styles.css          # Styling and responsive design
├── script.js           # Application logic and calculations
└── README.md           # This file
```

## 📖 How to Use

### 1. Set Reference Date
- Select a reference date (typically your next planned entry date or today)
- The system will calculate backwards 365 days from this date

### 2. Add Trips
1. Enter your **Entry Date** to Japan
2. Enter your **Exit Date** from Japan
3. (Optional) Add any temporary exits to other countries during your stay:
   - Click "新增離境期間" / "Add Temporary Exit"
   - Enter the dates you left and returned to Japan
   - Add multiple temporary exits if needed
4. Click "新增行程" / "Add Trip"

### 3. View Results
The calculator will show:
- **Remaining Days Available**: How many more days you can stay
- **Progress Bar**: Visual representation of your usage (0-180 days)
- **Status Indicator**:
  - 🟢 Green (Safe): Less than 150 days used
  - 🟡 Yellow (Caution): 150-179 days used
  - 🔴 Red (Danger): 180+ days used
- **Detailed Breakdown**: List of all trips counted in the period

### 4. Manage Trips
- View all recorded trips in the "已記錄的行程" / "Recorded Trips" section
- Delete any trip by clicking the "刪除" / "Delete" button
- Your data is automatically saved in your browser

### 5. Switch Languages
Click the language toggle button in the header to switch between Traditional Chinese and English.

## 🧮 Calculation Logic

### How It Works

1. **365-Day Rolling Period**
   - From your reference date, the system counts back 365 days
   - Only trips that overlap with this period are counted

2. **Day Counting**
   - Days are counted inclusively (both entry and exit dates count)
   - Example: Entry on Jan 1, Exit on Jan 10 = 10 days

3. **Temporary Exits**
   - Days spent outside Japan are subtracted from your total
   - Example: 30-day trip with 5 days in Korea = 25 net days in Japan

4. **Overlap Calculation**
   - If a trip partially overlaps the 365-day period, only overlapping days count
   - Temporary exits are also calculated proportionally

### Example Scenarios

#### Scenario 1: Simple Trip
- Entry: 2026-01-01
- Exit: 2026-01-30
- Result: 30 days used

#### Scenario 2: Trip with Temporary Exit
- Entry: 2026-01-01
- Exit: 2026-01-30
- Temporary Exit: 2026-01-10 to 2026-01-15 (6 days)
- Result: 24 net days in Japan (30 - 6)

#### Scenario 3: Multiple Trips
- Trip 1: 2025-03-01 to 2025-03-30 (30 days)
- Trip 2: 2025-08-01 to 2025-08-20 (20 days)
- Trip 3: 2026-01-01 to 2026-01-15 (15 days)
- Reference Date: 2026-01-15
- Result: 65 days used in the past 365 days

## ⚠️ Important Notes

### Validation Rules
- Exit date must be after entry date
- Single stay cannot exceed 90 days
- Temporary exit dates must be within the trip period
- Return date must be after exit date

### Limitations
- This calculator is for **reference only**
- Always verify with official Japan Immigration Bureau regulations
- Immigration officers have final authority on entry decisions
- Rules may change; check current regulations before travel

### Data Privacy
- All data is stored locally in your browser
- No data is sent to any server
- Clear your browser data to remove saved trips

## 🎨 Design Features

### User Interface
- Clean, modern gradient design
- Intuitive date input fields
- Clear visual hierarchy
- Responsive layout for all screen sizes

### Color Coding
- **Purple Gradient**: Primary branding and headers
- **Green**: Safe status (< 150 days)
- **Yellow**: Warning status (150-179 days)
- **Red**: Danger status (≥ 180 days)

### Accessibility
- Semantic HTML structure
- Clear labels and descriptions
- High contrast text
- Mobile-friendly touch targets

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox and gradients
- **JavaScript (ES6+)**: Application logic
- **LocalStorage API**: Data persistence

### Browser Compatibility
Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

### No Dependencies
- Pure vanilla JavaScript
- No frameworks or libraries required
- No build process needed
- Works offline after initial load

## 📱 Mobile Support

The calculator is fully responsive and optimized for:
- Smartphones (portrait and landscape)
- Tablets
- Desktop computers
- Large displays

## 🌐 Language Support

### Traditional Chinese (繁體中文)
- Default language
- Complete translation of all interface elements
- Culturally appropriate terminology

### English
- Full English translation
- Clear, professional language
- International terminology

## 🤝 Support

For questions about:
- **Japan Immigration Rules**: Contact Japan Immigration Bureau
- **Calculator Usage**: Refer to this README
- **Technical Issues**: Check browser console for errors

## 📄 License

This project is provided as-is for personal use. Feel free to modify and adapt for your needs.

## 🙏 Acknowledgments

Created to help Taiwan passport holders navigate Japan's visa-free stay regulations with confidence and clarity.

---

**Disclaimer**: This calculator is an unofficial tool for reference purposes only. Always consult official sources for the most current and accurate immigration regulations.