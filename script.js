// Sample data: multiple doctors each with a weekly availability array.
const doctors = [
  {
    id: 'dr-priya',
    name: 'Dr. Priya Sharma',
    availability: [
      { day: 'Monday', slots: [{start: '09:00', end: '12:00'}, {start: '14:00', end: '17:00'}] },
      { day: 'Tuesday', slots: [{start: '10:00', end: '13:00'}] },
      { day: 'Wednesday', slots: [] },
      { day: 'Thursday', slots: [{start: '09:30', end: '12:30'}, {start: '15:00', end: '18:00'}] },
      { day: 'Friday', slots: [{start: '09:00', end: '12:00'}] },
      { day: 'Saturday', slots: [{start: '10:00', end: '14:00'}] },
      { day: 'Sunday', slots: [] }
    ]
  },
  {
    id: 'dr-john',
    name: 'Dr. John Doe',
    availability: [
      { day: 'Monday', slots: [{start: '08:00', end: '11:00'}] },
      { day: 'Tuesday', slots: [{start: '13:00', end: '16:00'}] },
      { day: 'Wednesday', slots: [{start: '09:00', end: '12:00'}] },
      { day: 'Thursday', slots: [] },
      { day: 'Friday', slots: [{start: '14:00', end: '17:00'}] },
      { day: 'Saturday', slots: [] },
      { day: 'Sunday', slots: [] }
    ]
  },
  {
    id: 'dr-lee',
    name: 'Dr. Mei Lee',
    availability: [
      { day: 'Monday', slots: [] },
      { day: 'Tuesday', slots: [{start: '09:00', end: '11:30'}, {start: '15:00', end: '17:00'}] },
      { day: 'Wednesday', slots: [{start: '10:00', end: '13:00'}] },
      { day: 'Thursday', slots: [{start: '09:00', end: '12:00'}] },
      { day: 'Friday', slots: [] },
      { day: 'Saturday', slots: [{start: '09:30', end: '12:30'}] },
      { day: 'Sunday', slots: [] }
    ]
  }
];

const doctorSelect = document.getElementById('doctorSelect');
const daySelect = document.getElementById('daySelect');
const tableBody = document.querySelector('#scheduleTable tbody');
const searchInput = document.getElementById('search');
const clearBtn = document.getElementById('clear');
const summary = document.getElementById('summary');

function formatSlot(s){
  return `${s.start}–${s.end}`;
}

function populateDoctorSelect(){
  doctors.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = d.name;
    doctorSelect.appendChild(opt);
  });
}

function getDoctorById(id){
  return doctors.find(d => d.id === id) || doctors[0];
}

function populateDaySelect(availability){
  // Clear existing options except the 'All days' option
  // (first option is 'All days')
  while(daySelect.options.length > 1) daySelect.remove(1);

  availability.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d.day;
    opt.textContent = d.day;
    daySelect.appendChild(opt);
  });
}

function renderTable(doctorId, filterDay = 'all', query = ''){
  const doctor = getDoctorById(doctorId);
  const availability = doctor.availability;

  tableBody.innerHTML = '';
  let totalAvailableDays = 0;
  const cleanQuery = query.trim().toLowerCase();

  availability.forEach(row => {
    if(filterDay !== 'all' && row.day !== filterDay) return;

    const tr = document.createElement('tr');
    const today = new Date();
    const weekdayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    if(row.day === weekdayNames[today.getDay()]) tr.classList.add('current-day');

    const tdDay = document.createElement('td');
    tdDay.textContent = row.day;

    const tdAvail = document.createElement('td');
    const isAvailable = row.slots && row.slots.length > 0;
    tdAvail.textContent = isAvailable ? 'Yes' : 'No';
    tdAvail.className = isAvailable ? 'available-yes' : 'available-no';

    const tdSlots = document.createElement('td');
    tdSlots.className = 'slots-cell';
    const slotsContainer = document.createElement('div');
    slotsContainer.className = 'slots';

    if(isAvailable){
      totalAvailableDays++;
      row.slots.forEach(s => {
        const txt = formatSlot(s);
        const matches = !cleanQuery || txt.toLowerCase().includes(cleanQuery) || row.day.toLowerCase().includes(cleanQuery);
        if(matches){
          const span = document.createElement('span');
          span.className = 'slot ok';
          span.textContent = txt;
          slotsContainer.appendChild(span);
        }
      });

      if(!slotsContainer.children.length && cleanQuery){
        const span = document.createElement('span');
        span.className = 'slot';
        span.textContent = 'no matching slots';
        slotsContainer.appendChild(span);
      }
    } else {
      const span = document.createElement('span');
      span.className = 'slot';
      span.textContent = 'Not available';
      slotsContainer.appendChild(span);
    }

    tdSlots.appendChild(slotsContainer);

    tr.appendChild(tdDay);
    tr.appendChild(tdAvail);
    tr.appendChild(tdSlots);

    tableBody.appendChild(tr);
  });

  summary.textContent = `${doctor.name}: ${totalAvailableDays} day(s) with availability shown`;
}

function init(){
  populateDoctorSelect();
  // Populate daySelect based on default doctor's availability
  const initialDoctorId = doctorSelect.value || doctors[0].id;
  populateDaySelect(getDoctorById(initialDoctorId).availability);
  renderTable(initialDoctorId);

  doctorSelect.addEventListener('change', ()=>{
    const id = doctorSelect.value;
    populateDaySelect(getDoctorById(id).availability);
    renderTable(id, daySelect.value, searchInput.value);
  });

  daySelect.addEventListener('change', ()=>{
    renderTable(doctorSelect.value, daySelect.value, searchInput.value);
  });

  searchInput.addEventListener('input', ()=>{
    renderTable(doctorSelect.value, daySelect.value, searchInput.value);
  });

  clearBtn.addEventListener('click', ()=>{
    daySelect.value = 'all';
    searchInput.value = '';
    renderTable(doctorSelect.value);
  });
}

// Initialize on DOM ready
if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', init);
} else init();
