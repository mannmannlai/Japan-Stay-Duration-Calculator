// Language translations
const translations = {
    zh: {
        pageTitle: '日本停留天數計算機',
        langText: 'English',
        infoTitle: '規定說明',
        info1: '台灣護照持有者可免簽證入境日本',
        info2: '每次停留最多 90 天',
        info3: '任何 365 天內累計停留不可超過 180 天',
        refDateTitle: '下次預計入境日期',
        refDateDesc: '輸入您下次預計入境日本的日期（系統會往前推算 365 天計算可停留天數）',
        refDateLabel: '預計入境日期：',
        addTripTitle: '新增日本行程',
        entryLabel: '入境日期：',
        exitLabel: '出境日期：',
        tempExitsTitle: '期間離境至其他國家（可選）',
        tempExitsDesc: '如果在日本期間曾短暫離境至其他國家，請新增這些日期',
        addTempExitText: '新增離境期間',
        tempExitStartLabel: '離境日期：',
        tempExitEndLabel: '返回日期：',
        removeText: '移除',
        addTripBtnText: '新增行程',
        clearFormText: '清除',
        tripsListTitle: '已記錄的行程',
        noTripsMsg: '尚未新增任何行程',
        deleteText: '刪除',
        daysText: '天',
        netDaysText: '實際停留：',
        tempExitsLabel: '期間離境：',
        resultsTitle: '計算結果',
        noResultsMsg: '請新增行程並選擇基準日期以查看結果',
        remainingDaysLabel: '剩餘可停留天數',
        usedDaysLabel: '已使用天數',
        periodLabel: '計算期間',
        totalDaysLabel: '總計',
        alertSafe: '✓ 您的停留天數在安全範圍內',
        alertWarning: '⚠ 注意：您已接近 180 天上限',
        alertDanger: '✗ 警告：您已超過或達到 180 天上限！',
        breakdownTitle: '詳細明細',
        tripColumn: '行程',
        daysColumn: '天數',
        footerText: '此計算機僅供參考，實際停留規定請以日本入國管理局為準',
        // Validation messages
        errorEntryRequired: '請輸入入境日期',
        errorExitRequired: '請輸入出境日期',
        errorExitBeforeEntry: '出境日期必須在入境日期之後',
        errorExceed90Days: '單次停留不可超過 90 天',
        errorTempExitDates: '離境期間的日期必須在行程期間內',
        errorTempExitInvalid: '離境返回日期必須在離境日期之後',
        errorRefDateRequired: '請輸入下次預計入境日期以查看計算結果',
        successTripAdded: '行程已新增',
        to: '至'
    },
    en: {
        pageTitle: 'Japan Stay Duration Calculator',
        langText: '繁體中文',
        infoTitle: 'Regulations',
        info1: 'Taiwan passport holders can enter Japan visa-free',
        info2: 'Maximum 90 days per visit',
        info3: 'Maximum 180 days total within any 365-day period',
        refDateTitle: 'Next Planned Entry Date',
        refDateDesc: 'Enter your next planned entry date to Japan (system will calculate available days by counting back 365 days)',
        refDateLabel: 'Planned Entry Date:',
        addTripTitle: 'Add Japan Trip',
        entryLabel: 'Entry Date:',
        exitLabel: 'Exit Date:',
        tempExitsTitle: 'Temporary Exits to Other Countries (Optional)',
        tempExitsDesc: 'If you left Japan temporarily to visit other countries during your stay, add those dates here',
        addTempExitText: 'Add Temporary Exit',
        tempExitStartLabel: 'Exit Date:',
        tempExitEndLabel: 'Return Date:',
        removeText: 'Remove',
        addTripBtnText: 'Add Trip',
        clearFormText: 'Clear',
        tripsListTitle: 'Recorded Trips',
        noTripsMsg: 'No trips added yet',
        deleteText: 'Delete',
        daysText: 'days',
        netDaysText: 'Net stay: ',
        tempExitsLabel: 'Temporary exits: ',
        resultsTitle: 'Calculation Results',
        noResultsMsg: 'Please add trips and select a reference date to see results',
        remainingDaysLabel: 'Remaining Days Available',
        usedDaysLabel: 'Days Used',
        periodLabel: 'Calculation Period',
        totalDaysLabel: 'Total',
        alertSafe: '✓ Your stay duration is within safe limits',
        alertWarning: '⚠ Caution: You are approaching the 180-day limit',
        alertDanger: '✗ Warning: You have reached or exceeded the 180-day limit!',
        breakdownTitle: 'Detailed Breakdown',
        tripColumn: 'Trip',
        daysColumn: 'Days',
        footerText: 'This calculator is for reference only. Please refer to Japan Immigration Bureau for official regulations.',
        // Validation messages
        errorEntryRequired: 'Please enter entry date',
        errorExitRequired: 'Please enter exit date',
        errorExitBeforeEntry: 'Exit date must be after entry date',
        errorExceed90Days: 'Single stay cannot exceed 90 days',
        errorTempExitDates: 'Temporary exit dates must be within the trip period',
        errorTempExitInvalid: 'Return date must be after exit date',
        errorRefDateRequired: 'Please enter your next planned entry date to view calculation results',
        successTripAdded: 'Trip added successfully',
        to: 'to'
    }
};

// Global state
let currentLang = 'zh';
let trips = [];
let tempExitCounter = 0;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set today as default reference date
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('referenceDate').value = today;
    
    // Load saved data from localStorage
    loadFromLocalStorage();
    
    // Initial render
    updateLanguage();
    renderTrips();
    calculateTotal();
});

// Language toggle
function toggleLanguage() {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    updateLanguage();
    renderTrips();
    calculateTotal();
}

function updateLanguage() {
    const t = translations[currentLang];
    
    // Update all text elements
    document.getElementById('pageTitle').textContent = t.pageTitle;
    document.getElementById('langText').textContent = t.langText;
    document.getElementById('infoTitle').textContent = t.infoTitle;
    document.getElementById('info1').textContent = t.info1;
    document.getElementById('info2').textContent = t.info2;
    document.getElementById('info3').textContent = t.info3;
    document.getElementById('refDateTitle').textContent = t.refDateTitle;
    document.getElementById('refDateDesc').textContent = t.refDateDesc;
    document.getElementById('refDateLabel').textContent = t.refDateLabel;
    document.getElementById('addTripTitle').textContent = t.addTripTitle;
    document.getElementById('entryLabel').textContent = t.entryLabel;
    document.getElementById('exitLabel').textContent = t.exitLabel;
    document.getElementById('tempExitsTitle').textContent = t.tempExitsTitle;
    document.getElementById('tempExitsDesc').textContent = t.tempExitsDesc;
    document.getElementById('addTempExitText').textContent = t.addTempExitText;
    document.getElementById('addTripBtnText').textContent = t.addTripBtnText;
    document.getElementById('clearFormText').textContent = t.clearFormText;
    document.getElementById('tripsListTitle').textContent = t.tripsListTitle;
    document.getElementById('resultsTitle').textContent = t.resultsTitle;
    document.getElementById('footerText').textContent = t.footerText;
    
    // Update HTML lang attribute
    document.documentElement.lang = currentLang === 'zh' ? 'zh-TW' : 'en';
}

// Add temporary exit input fields
function addTempExitInput() {
    const t = translations[currentLang];
    tempExitCounter++;
    
    const tempExitsList = document.getElementById('tempExitsList');
    const tempExitDiv = document.createElement('div');
    tempExitDiv.className = 'temp-exit-item';
    tempExitDiv.id = `tempExit${tempExitCounter}`;
    
    tempExitDiv.innerHTML = `
        <div class="input-group">
            <label>${t.tempExitStartLabel}</label>
            <input type="date" class="temp-exit-start" required>
        </div>
        <div class="input-group">
            <label>${t.tempExitEndLabel}</label>
            <input type="date" class="temp-exit-end" required>
        </div>
        <button type="button" onclick="removeTempExit(${tempExitCounter})">${t.removeText}</button>
    `;
    
    tempExitsList.appendChild(tempExitDiv);
}

function removeTempExit(id) {
    const element = document.getElementById(`tempExit${id}`);
    if (element) {
        element.remove();
    }
}

// Clear form
function clearForm() {
    document.getElementById('entryDate').value = '';
    document.getElementById('exitDate').value = '';
    document.getElementById('tempExitsList').innerHTML = '';
    tempExitCounter = 0;
}

// Calculate days between two dates (inclusive)
function calculateDays(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end dates
    return diffDays;
}

// Validate and add trip
function addTrip() {
    const t = translations[currentLang];
    const entryDate = document.getElementById('entryDate').value;
    const exitDate = document.getElementById('exitDate').value;
    
    // Validation
    if (!entryDate) {
        alert(t.errorEntryRequired);
        return;
    }
    
    if (!exitDate) {
        alert(t.errorExitRequired);
        return;
    }
    
    if (new Date(exitDate) < new Date(entryDate)) {
        alert(t.errorExitBeforeEntry);
        return;
    }
    
    const totalDays = calculateDays(entryDate, exitDate);
    
    if (totalDays > 90) {
        alert(t.errorExceed90Days);
        return;
    }
    
    // Get temporary exits
    const tempExits = [];
    const tempExitItems = document.querySelectorAll('.temp-exit-item');
    
    for (let item of tempExitItems) {
        const startInput = item.querySelector('.temp-exit-start');
        const endInput = item.querySelector('.temp-exit-end');
        
        if (startInput.value && endInput.value) {
            const tempStart = startInput.value;
            const tempEnd = endInput.value;
            
            // Validate temporary exit dates
            if (new Date(tempEnd) < new Date(tempStart)) {
                alert(t.errorTempExitInvalid);
                return;
            }
            
            if (new Date(tempStart) < new Date(entryDate) || new Date(tempEnd) > new Date(exitDate)) {
                alert(t.errorTempExitDates);
                return;
            }
            
            tempExits.push({
                start: tempStart,
                end: tempEnd,
                days: calculateDays(tempStart, tempEnd)
            });
        }
    }
    
    // Calculate net days (total days minus temporary exit days)
    const tempExitDays = tempExits.reduce((sum, exit) => sum + exit.days, 0);
    const netDays = totalDays - tempExitDays;
    
    // Add trip to array
    const trip = {
        id: Date.now(),
        entryDate,
        exitDate,
        totalDays,
        tempExits,
        tempExitDays,
        netDays
    };
    
    trips.push(trip);
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Clear form and render
    clearForm();
    renderTrips();
    calculateTotal();
    
    alert(t.successTripAdded);
}

// Delete trip
function deleteTrip(id) {
    trips = trips.filter(trip => trip.id !== id);
    saveToLocalStorage();
    renderTrips();
    calculateTotal();
}

// Render trips list
function renderTrips() {
    const t = translations[currentLang];
    const tripsList = document.getElementById('tripsList');
    
    if (trips.length === 0) {
        tripsList.innerHTML = `<p class="no-data">${t.noTripsMsg}</p>`;
        return;
    }
    
    tripsList.innerHTML = trips.map(trip => {
        let tempExitsHtml = '';
        if (trip.tempExits.length > 0) {
            tempExitsHtml = `
                <div class="temp-exits-list">
                    <strong>${t.tempExitsLabel}</strong>
                    ${trip.tempExits.map(exit => 
                        `<div class="temp-exit-display">• ${exit.start} ${t.to} ${exit.end} (${exit.days} ${t.daysText})</div>`
                    ).join('')}
                </div>
            `;
        }
        
        return `
            <div class="trip-card">
                <div class="trip-header">
                    <div class="trip-dates">${trip.entryDate} ${t.to} ${trip.exitDate}</div>
                    <div class="trip-days">${trip.netDays} ${t.daysText}</div>
                </div>
                <div class="trip-details">
                    ${t.netDaysText}${trip.netDays} ${t.daysText}
                    ${trip.tempExitDays > 0 ? ` (${trip.totalDays} ${t.daysText} - ${trip.tempExitDays} ${t.daysText})` : ''}
                </div>
                ${tempExitsHtml}
                <div class="trip-actions">
                    <button class="btn-delete" onclick="deleteTrip(${trip.id})">${t.deleteText}</button>
                </div>
            </div>
        `;
    }).join('');
}

// Calculate total days in 365-day period
function calculateTotal() {
    const t = translations[currentLang];
    const resultsContent = document.getElementById('resultsContent');
    const referenceDate = document.getElementById('referenceDate').value;
    
    if (!referenceDate || trips.length === 0) {
        resultsContent.innerHTML = `<p class="no-data">${t.noResultsMsg}</p>`;
        return;
    }
    
    // Calculate 365-day period (from reference date back 365 days)
    const refDate = new Date(referenceDate);
    const startDate = new Date(refDate);
    startDate.setDate(startDate.getDate() - 364); // 365 days including reference date
    
    // Calculate overlapping days for each trip
    let totalDaysInPeriod = 0;
    const tripsInPeriod = [];
    
    trips.forEach(trip => {
        const tripStart = new Date(trip.entryDate);
        const tripEnd = new Date(trip.exitDate);
        
        // Check if trip overlaps with the 365-day period
        if (tripEnd >= startDate && tripStart <= refDate) {
            // Calculate overlapping portion
            const overlapStart = tripStart > startDate ? tripStart : startDate;
            const overlapEnd = tripEnd < refDate ? tripEnd : refDate;
            
            // Calculate days in overlap
            const overlapDays = calculateDays(
                overlapStart.toISOString().split('T')[0],
                overlapEnd.toISOString().split('T')[0]
            );
            
            // Calculate temp exits that fall within the overlap period
            let tempExitDaysInOverlap = 0;
            trip.tempExits.forEach(exit => {
                const exitStart = new Date(exit.start);
                const exitEnd = new Date(exit.end);
                
                if (exitEnd >= overlapStart && exitStart <= overlapEnd) {
                    const exitOverlapStart = exitStart > overlapStart ? exitStart : overlapStart;
                    const exitOverlapEnd = exitEnd < overlapEnd ? exitEnd : overlapEnd;
                    
                    tempExitDaysInOverlap += calculateDays(
                        exitOverlapStart.toISOString().split('T')[0],
                        exitOverlapEnd.toISOString().split('T')[0]
                    );
                }
            });
            
            const netOverlapDays = overlapDays - tempExitDaysInOverlap;
            
            if (netOverlapDays > 0) {
                totalDaysInPeriod += netOverlapDays;
                tripsInPeriod.push({
                    ...trip,
                    overlapDays: netOverlapDays
                });
            }
        }
    });
    
    // Calculate remaining days
    const remainingDays = 180 - totalDaysInPeriod;
    
    // Determine status
    let status = 'safe';
    let alertMessage = t.alertSafe;
    if (totalDaysInPeriod >= 180) {
        status = 'danger';
        alertMessage = t.alertDanger;
    } else if (totalDaysInPeriod >= 150) {
        status = 'warning';
        alertMessage = t.alertWarning;
    }
    
    // Calculate progress percentage
    const progressPercent = Math.min((totalDaysInPeriod / 180) * 100, 100);
    
    // Format dates for display
    const formatDate = (date) => {
        return date.toISOString().split('T')[0];
    };
    
    // Render results
    resultsContent.innerHTML = `
        <div class="result-card result-main">
            <div class="result-label">${t.remainingDaysLabel}</div>
            <div class="result-number ${status}">${remainingDays >= 0 ? remainingDays : 0}</div>
            <div class="result-label">${t.daysText}</div>
            
            <div class="progress-bar">
                <div class="progress-fill ${status}" style="width: ${progressPercent}%">
                    ${totalDaysInPeriod} / 180 ${t.daysText}
                </div>
            </div>
            
            <div class="alert-box ${status}">
                ${alertMessage}
            </div>
            
            <div style="margin-top: 20px; color: #666; font-size: 0.9rem;">
                <strong>${t.periodLabel}:</strong> ${formatDate(startDate)} ${t.to} ${formatDate(refDate)}
            </div>
        </div>
        
        ${tripsInPeriod.length > 0 ? `
            <div class="result-card">
                <h3>${t.breakdownTitle}</h3>
                <table class="breakdown-table">
                    <thead>
                        <tr>
                            <th>${t.tripColumn}</th>
                            <th>${t.daysColumn}</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tripsInPeriod.map(trip => `
                            <tr>
                                <td>${trip.entryDate} ${t.to} ${trip.exitDate}</td>
                                <td>${trip.overlapDays}</td>
                            </tr>
                        `).join('')}
                        <tr class="total-row">
                            <td>${t.totalDaysLabel}</td>
                            <td>${totalDaysInPeriod}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        ` : ''}
    `;
}

// LocalStorage functions
function saveToLocalStorage() {
    localStorage.setItem('japanStayTrips', JSON.stringify(trips));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('japanStayTrips');
    if (saved) {
        trips = JSON.parse(saved);
    }
}

// Made with Bob
