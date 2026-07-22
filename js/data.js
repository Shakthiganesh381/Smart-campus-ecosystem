/**
 * AuraCampus AI - Core Campus Dataset & Telemetry Engine
 */

export const CAMPUS_DATA = {
    info: {
        name: "Aura University Tech Campus",
        totalStudents: 14820,
        activeShuttles: 6,
        weather: { temp: "24°C", condition: "Sunny", icon: "fa-sun" },
        systemHealth: "99.8% Optimal"
    },
    
    // Campus Map Nodes (Coordinates scaled for 1000x700 Canvas)
    nodes: {
        "N_GATE": { id: "N_GATE", name: "Main Campus Gate", x: 120, y: 550, type: "gate", zone: "Entry", description: "Primary campus entrance with visitor check-in and security hub." },
        "N_BUS_HUB": { id: "N_BUS_HUB", name: "Central Bus Terminal", x: 220, y: 520, type: "transit", zone: "Transit", description: "Main shuttle terminal connecting all internal campus routes." },
        "N_ENG_BLOCK": { id: "N_ENG_BLOCK", name: "Engineering & Tech Complex", x: 340, y: 320, type: "academic", zone: "North Academic", floors: 5, rooms: ["Lab 101", "Lab 302 (Microprocessor)", "Auditorium E1", "Dean Office"] },
        "N_SCI_BLOCK": { id: "N_SCI_BLOCK", name: "Science & Research Center", x: 500, y: 220, type: "academic", zone: "North Academic", floors: 4, rooms: ["Physics Lab 2", "BioTech Hub", "Chem Hall A"] },
        "N_LIBRARY": { id: "N_LIBRARY", name: "Central Knowledge Library", x: 520, y: 380, type: "facility", zone: "Central Core", floors: 3, capacity: 600, currentOccupancy: 340 },
        "N_STUDENT_CTR": { id: "N_STUDENT_CTR", name: "Student Union & Dining Hall", x: 680, y: 440, type: "amenity", zone: "Central Core", floors: 2, foodStalls: 8, queueTimeMins: 6 },
        "N_PLACEMENT": { id: "N_PLACEMENT", name: "Innovation & Placement Hub", x: 760, y: 280, type: "placement", zone: "East Wing", floors: 3, interviewRooms: 24 },
        "N_SPORTS": { id: "N_SPORTS", name: "Sports Arena & Pool Complex", x: 880, y: 560, type: "sports", zone: "South East", facilities: ["Indoor Basketball", "Olympic Pool", "Gym"] },
        "N_HOSTEL_N": { id: "N_HOSTEL_N", name: "North Campus Hostels (A-D)", x: 300, y: 140, type: "residence", zone: "Hostel Zone North", capacity: 2200 },
        "N_HOSTEL_S": { id: "N_HOSTEL_S", name: "South Campus Hostels (E-H)", x: 420, y: 620, type: "residence", zone: "Hostel Zone South", capacity: 2400 },
        "N_AUDITORIUM": { id: "N_AUDITORIUM", name: "Grand University Auditorium", x: 700, y: 160, type: "cultural", zone: "East Wing", capacity: 1500 },
        "N_PARKING_C": { id: "N_PARKING_C", name: "EV & General Parking Lot C", x: 180, y: 380, type: "parking", totalSpots: 180, availableSpots: 42 }
    },

    // Graph Edges for Pathfinding with Distance (meters) and Covered Walkway status
    edges: [
        { from: "N_GATE", to: "N_BUS_HUB", dist: 120, covered: true },
        { from: "N_GATE", to: "N_PARKING_C", dist: 180, covered: false },
        { from: "N_BUS_HUB", to: "N_PARKING_C", dist: 150, covered: true },
        { from: "N_BUS_HUB", to: "N_ENG_BLOCK", dist: 220, covered: true },
        { from: "N_PARKING_C", to: "N_ENG_BLOCK", dist: 190, covered: false },
        { from: "N_ENG_BLOCK", to: "N_HOSTEL_N", dist: 210, covered: true },
        { from: "N_ENG_BLOCK", to: "N_SCI_BLOCK", dist: 180, covered: true },
        { from: "N_ENG_BLOCK", to: "N_LIBRARY", dist: 160, covered: true },
        { from: "N_HOSTEL_N", to: "N_SCI_BLOCK", dist: 230, covered: false },
        { from: "N_SCI_BLOCK", to: "N_LIBRARY", dist: 170, covered: true },
        { from: "N_SCI_BLOCK", to: "N_AUDITORIUM", dist: 240, covered: false },
        { from: "N_LIBRARY", to: "N_STUDENT_CTR", dist: 180, covered: true },
        { from: "N_LIBRARY", to: "N_HOSTEL_S", dist: 260, covered: false },
        { from: "N_STUDENT_CTR", to: "N_PLACEMENT", dist: 190, covered: true },
        { from: "N_STUDENT_CTR", to: "N_SPORTS", dist: 250, covered: false },
        { from: "N_STUDENT_CTR", to: "N_HOSTEL_S", dist: 210, covered: true },
        { from: "N_PLACEMENT", to: "N_AUDITORIUM", dist: 150, covered: true },
        { from: "N_PLACEMENT", to: "N_SPORTS", dist: 280, covered: false }
    ],

    // Campus Shuttle Bus Live Telemetry & Routes
    shuttles: [
        {
            id: "BUS_101",
            name: "Campus Express #1",
            route: ["N_BUS_HUB", "N_ENG_BLOCK", "N_SCI_BLOCK", "N_PLACEMENT", "N_STUDENT_CTR", "N_BUS_HUB"],
            currentStopIndex: 1,
            progress: 0.65,
            speedKmh: 22,
            occupancy: "68% (Moderate)",
            driver: "Alex Rivera",
            nextArrivalEtaMins: 3
        },
        {
            id: "BUS_102",
            name: "Hostel Shuttle #2",
            route: ["N_BUS_HUB", "N_HOSTEL_N", "N_ENG_BLOCK", "N_LIBRARY", "N_HOSTEL_S", "N_BUS_HUB"],
            currentStopIndex: 3,
            progress: 0.30,
            speedKmh: 18,
            occupancy: "42% (Seats Free)",
            driver: "Samantha Vance",
            nextArrivalEtaMins: 2
        },
        {
            id: "BUS_103",
            name: "East Wing Shuttle #3",
            route: ["N_BUS_HUB", "N_STUDENT_CTR", "N_SPORTS", "N_PLACEMENT", "N_AUDITORIUM", "N_BUS_HUB"],
            currentStopIndex: 0,
            progress: 0.10,
            speedKmh: 25,
            occupancy: "88% (High Load)",
            driver: "Rajesh Kumar",
            nextArrivalEtaMins: 5
        }
    ],

    // Personalized Student Timeline (Current Day Schedule)
    studentSchedule: [
        {
            id: "SCH_01",
            time: "09:00 AM - 10:00 AM",
            type: "lecture",
            title: "Distributed AI Systems",
            locationNode: "N_ENG_BLOCK",
            room: "Lecture Hall 401",
            instructor: "Dr. Elena Rostova",
            status: "Completed",
            tags: ["Mandatory", "Attendance Logged"]
        },
        {
            id: "SCH_02",
            time: "10:30 AM - 12:30 PM",
            type: "lab",
            title: "Microprocessor & Embedded IoT Lab",
            locationNode: "N_ENG_BLOCK",
            room: "Lab 302",
            instructor: "Prof. Marcus Thorne",
            status: "Upcoming",
            isNext: true,
            smartAlert: "Shuttle #2 departs Bus Terminal in 4 mins. Walking to Stop B now ensures 10:25 AM arrival.",
            tags: ["Hardware Required", "Graded Lab"]
        },
        {
            id: "SCH_03",
            time: "01:00 PM - 02:00 PM",
            type: "break",
            title: "Lunch & Networking",
            locationNode: "N_STUDENT_CTR",
            room: "Central Dining - Stall 4",
            status: "Scheduled",
            tags: ["Live Queue: 6 mins"]
        },
        {
            id: "SCH_04",
            time: "02:30 PM - 04:00 PM",
            type: "placement",
            title: "Tesla Autonomous AI Placement Drive - Tech Screening",
            locationNode: "N_PLACEMENT",
            room: "Auditorium P2",
            status: "Urgent Deadline",
            tags: ["Placement Drive", "ID Card Required"],
            actionRequired: "Confirm Seat Registration by 01:30 PM"
        },
        {
            id: "SCH_05",
            time: "05:00 PM - 06:30 PM",
            type: "event",
            title: "Robotics & CV Hackathon Briefing",
            locationNode: "N_AUDITORIUM",
            room: "Main Stage",
            status: "Optional",
            tags: ["Club Event", "Free Swag"]
        }
    ],

    // Computer Vision Live Feeds Simulation Data
    cvCameras: [
        {
            id: "CAM_01",
            name: "CAM-01: Engineering Block Plaza",
            location: "Engineering Complex",
            nodeId: "N_ENG_BLOCK",
            status: "ONLINE",
            crowdCount: 42,
            densityLevel: "Medium",
            anomaliesDetected: 0,
            streamPlaceholder: "Engineering Plaza Cam",
            detectedObjects: ["42 Students", "3 Electric Scooters", "1 Maintenance Cart"]
        },
        {
            id: "CAM_02",
            name: "CAM-02: Central Dining Queue",
            location: "Student Union",
            nodeId: "N_STUDENT_CTR",
            status: "ONLINE",
            crowdCount: 115,
            densityLevel: "High",
            anomaliesDetected: 0,
            streamPlaceholder: "Dining Hall Camera",
            detectedObjects: ["115 People", "Queue Line 14m", "Avg Wait: 7 mins"]
        },
        {
            id: "CAM_03",
            name: "CAM-03: North Hostel Perimeter",
            location: "North Hostels",
            nodeId: "N_HOSTEL_N",
            status: "ONLINE",
            crowdCount: 18,
            densityLevel: "Low",
            anomaliesDetected: 0,
            streamPlaceholder: "Hostel Quad Feed",
            detectedObjects: ["18 Passersby", "2 Bicycles"]
        },
        {
            id: "CAM_04",
            name: "CAM-04: Innovation Hub Entrance",
            location: "Placement Hub",
            nodeId: "N_PLACEMENT",
            status: "ONLINE",
            crowdCount: 88,
            densityLevel: "High",
            anomaliesDetected: 0,
            streamPlaceholder: "Placement Drive Cam",
            detectedObjects: ["88 Candidates", "Entry Gate Clear"]
        }
    ],

    // IoT Energy & Environmental Monitoring Telemetry
    energyTelemetry: {
        totalCampusLoadKw: 1420,
        solarGenerationKw: 680,
        gridImportKw: 740,
        carbonSavedTons: 14.2,
        avgTemperatureC: 22.5,
        buildings: [
            { id: "B_ENG", name: "Engineering Complex", loadKw: 420, solarKw: 210, efficiency: 94, hvacMode: "AI Eco-Optimize", occupancyPct: 78, alert: null },
            { id: "B_SCI", name: "Science & Research Center", loadKw: 350, solarKw: 180, efficiency: 91, hvacMode: "Lab Precision Cooling", occupancyPct: 62, alert: null },
            { id: "B_LIB", name: "Central Library", loadKw: 190, solarKw: 140, efficiency: 98, hvacMode: "Smart Air Balance", occupancyPct: 56, alert: null },
            { id: "B_STU", name: "Student Union & Dining", loadKw: 280, solarKw: 90, efficiency: 88, hvacMode: "Peak Load Mode", occupancyPct: 92, alert: null },
            { id: "B_AUD", name: "University Auditorium", loadKw: 180, solarKw: 60, efficiency: 76, hvacMode: "Idle Low-Power Mode", occupancyPct: 5, alert: "Pre-cooling scheduled for 04:30 PM Event" }
        ],
        predictiveAlerts: [
            { id: "PA_01", severity: "warning", building: "Engineering Complex", item: "AC Compressor Unit 3B", msg: "Vibration anomaly detected. AI predicts failure within 72 hrs. Maintenance ticket generated automatically.", status: "Auto-Scheduled" },
            { id: "PA_02", severity: "info", building: "Central Library", item: "Solar Inverter 2", msg: "Operating at 99.1% efficiency. Clean panel sweep suggested at weekend.", status: "Monitored" }
        ]
    },

    // AI Chatbot Knowledge Base & Intents
    botIntents: [
        {
            keywords: ["next class", "schedule", "timetable", "where to go", "my class"],
            reply: "Your next class is **Microprocessor & Embedded IoT Lab** at **10:30 AM** in **Engineering Block (Lab 302)**. Shuttle #2 arrives at Bus Terminal in ~3 mins to take you there!"
        },
        {
            keywords: ["bus", "shuttle", "transport", "eta", "bus stop"],
            reply: "Current Live Shuttles:\n• **Campus Express #1**: Approaching Science Block (ETA 3 mins)\n• **Hostel Shuttle #2**: Near Central Library (ETA 2 mins)\n• **East Wing Shuttle #3**: At Bus Terminal (Boarding now)"
        },
        {
            keywords: ["placement", "job", "tesla", "interview", "drive"],
            reply: "⚡ **Upcoming Drive Alert**: Tesla Autonomous AI Technical Screening starts today at **02:30 PM** in **Placement Hub (Auditorium P2)**. Please confirm your registration by 01:30 PM."
        },
        {
            keywords: ["food", "cafeteria", "dining", "lunch", "queue", "eat"],
            reply: "🍔 **Student Union Dining Update**: Live crowd density is currently **High (115 people)**. Estimated queue wait time is **6-7 minutes**. Top stalls open: Stall 4 (Sub & Salads), Stall 2 (South Asian Bowls)."
        },
        {
            keywords: ["energy", "power", "solar", "hvac", "green", "carbon"],
            reply: "🌱 **Campus Eco Telemetry**: Solar power generation is currently supplying **47.8% (680 kW)** of total campus energy demand. Carbon saved today: **14.2 Tons**."
        },
        {
            keywords: ["sos", "emergency", "help", "security", "danger"],
            reply: "🚨 **EMERGENCY ACTION**: Click the red **Emergency SOS** button on the top right header to instantly broadcast your GPS beacon coordinates to Campus Security Patrol!"
        }
    ]
};
