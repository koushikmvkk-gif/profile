/* =====================================================================
   data.js — EVERYTHING personal lives here. Edit text, swap file names,
   add/remove items. You never need to touch index.html / styles.css / app.js.
   Leave an image path as "" to show a placeholder instead.
   Put image files in /assets and write the path, e.g. "assets/profile.jpg"
   ===================================================================== */
const SITE = {
  // ---------- BASIC INFO ----------
  name: "Koushik M",
  role: "Robotics · Embedded Systems · AIoT · Edge AI",
  pitch: "Mechatronics engineering student building robots and embedded systems in Embedded C, C++ and Python. From offline-AI robots to heavy-duty robotic arms. Looking for robotics and embedded engineering opportunities.",
  location: "Bengaluru, India",
  email: "koushikmvkk@gmail.com",
  phone: "+91 9880517556",
  resume: "",                            // add assets/resume.pdf when ready
  photo: "assets/profile.jpg",                            // e.g. "assets/profile.jpg"
  url: "https://koushikmvkk-gif.github.io/profile/", // GitHub Pages portfolio URL

  // ---------- PROFILE LINKS (leave "" to hide) ----------
  links: {
    linkedin: "https://www.linkedin.com/in/koushik-nair-4556b0291", // check this matches your real URL
    github: "https://github.com/koushikmvkk-gif",
    whatsapp: "https://wa.me/919880517556",
    other: []
  },

  // ---------- ABOUT ----------
  about: "I design and build mechatronic systems end to end: mechanical design, custom electronics, firmware and on-device ML. I enjoy turning a real-world problem into a working, tested prototype, from robotic arms to AI-powered monitoring systems.",
  education: {
    degree: "B.E. Mechatronics Engineering",
    college: "The Oxford College of Engineering (VTU), Bengaluru",
    year: "2027",
    cgpa: "8.5 / 10"
  },
  skills: {
    "Hardware / MCUs": ["Arduino", "ESP32 / ESP8266", "Raspberry Pi 5", "Sensors & Actuators", "PLC Fundamentals", "PCB Design", "Soldering"],
    "Edge AI & CV": ["TensorFlow Lite Micro", "Edge Impulse", "OpenCV", "ESP32-CAM"],
    "CAD / Design": ["SolidWorks", "Solid Edge", "KiCad", "Tinkercad", "MATLAB"],
    "Programming": ["Embedded C", "C++", "Python", "PlatformIO", "Git / GitHub"]
  },

  // ---------- PROJECTS ----------
  // category must be one of: "Robotics", "Edge AI", "IoT/Embedded"
  projects: [
    {
      id: "luna", title: "LUNA Desk Assistant", category: "Robotics", tags: ["Robotics", "Voice", "Home Automation"],
      summary: "Interactive desk companion combining offline voice interaction, face recognition, environmental monitoring and home controls.",
      problem: "Create a desktop companion and local smart-home interface that brings useful daily interactions into one device.",
      architecture: "Raspberry Pi 4 runs the Pygame interface and assistant features; an ESP32 acts as a separate Wi-Fi switch node for physical switch control.",
      hardware: ["Raspberry Pi 4", "ESP32", "Camera", "Environmental sensors", "Servo-operated switch controls"],
      role: "Built the desk assistant software and integrated its sensing, interaction and ESP32 control features.",
      challenges: ["Combining assistant features in one interface", "Separating the main application from the physical switch controller", "Providing local and remote interactions"],
      metrics: ["Voice interaction", "Face recognition", "Reminders, media browsing and Telegram alerts"],
      images: ["assets/projects/luna-assistant-1.jpeg", "assets/projects/luna-assistant-2.jpeg"], video: "", github: "https://github.com/koushikmvkk-gif/LUNA-Home-automation"
    },
    {
      id: "walle", title: "WALL-E", category: "Robotics", tags: ["Offline AI", "Embedded", "Robotics"],
      summary: "Modular Raspberry Pi 5 companion robot with local vision, voice interaction, person following, expressive display and environmental sensing.",
      problem: "Bring mobile interaction, local monitoring and responsive robot behaviors together in a student-built platform.",
      architecture: "Raspberry Pi 5 handles vision, voice and high-level control; dedicated ESP32 boards handle time-sensitive display, motor and arm tasks. The repository also documents an independent ESP32-S3 voice assistant.",
      hardware: ["Raspberry Pi 5", "ESP32", "ESP32-S3", "Camera Module 3", "MAX7219 LED matrices", "DHT22", "MQ-2", "Ultrasonic sensors", "Servo arm"],
      role: "Designed and integrated the modular robot platform, embedded controllers, interaction features and environmental monitoring.",
      challenges: ["Integrating distinct controllers and subsystems", "Combining local vision, voice and movement", "Adding remote monitoring while keeping the robot modular"],
      metrics: ["Local face detection and recognition", "Person-following with obstacle guard", "Repository includes build report"],
      images: ["assets/projects/walle-arms-raised.jpg", "assets/projects/walle-pi-camera.jpg", "assets/projects/walle-led-face.jpg", "assets/projects/walle-esp32-board.jpg", "assets/projects/walle-camera-mount.jpg", "assets/projects/walle-tracked.jpg"], video: "", github: "https://github.com/koushikmvkk-gif/wall-e-raspberry-pi"
    },
    {
      id: "efarm", title: "E-FARM", category: "Edge AI", tags: ["Edge AI", "IoT", "Agriculture"],
      summary: "Edge AI agriculture concept that uses environmental sensor data to recommend suitable crops and support remote monitoring.",
      problem: "Help farmers make data-informed crop choices using local environmental measurements, including in areas with limited connectivity.",
      architecture: "Environmental sensors feed an embedded controller, which processes measurements with an edge machine-learning model and presents recommendations through a monitoring interface.",
      hardware: ["ESP32", "Soil-moisture sensor", "Temperature and humidity sensors", "Light sensor", "Rain sensor"],
      role: "Developed the embedded IoT and edge-AI concept for crop recommendation.",
      challenges: ["Combining multiple sensor inputs", "Running recommendations at the edge", "Supporting remote-area operation"],
      metrics: ["Crop recommendation", "Remote monitoring concept"],
      images: ["assets/projects/efarm-rover.jpeg"], video: "", github: "https://github.com/koushikmvkk-gif/E-FARM-Edge-AI-Based-Smart-Agriculture-Crop-Recommendation-System"
    },
    {
      id: "hexapod", title: "Hexapod Walker", category: "Robotics", tags: ["Legged Robot", "3D Printing"],
      summary: "Six-legged, servo-driven walker with a 3D-printed body and legs.",
      problem: "Build a compact legged robot that can act as a subordinate agent alongside WALL-E in a planned swarm.",
      architecture: "ESP32-controlled servo-driven legs on a 3D-printed octagonal chassis; early walking prototype tested before the final printed body.",
      hardware: ["ESP32", "Servo motors", "3D-printed chassis and legs"],
      role: "Designed the 3D-printed body and legs and built and tested the walking prototype.",
      challenges: ["Coordinating six legs for stable walking", "Wiring and powering many servos"],
      metrics: ["Currently in testing"],
      images: ["assets/projects/hexapod.jpg", "assets/projects/hexapod-top.jpg", "assets/projects/hexapod-walking.jpg"], video: "", github: "https://github.com/koushikmvkk-gif/hexapod-spider-robot"
    },
    {
      id: "buja", title: "BUJA Heavy-Duty Robotic Arm", category: "Robotics", tags: ["Robotic Arm", "Embedded"],
      summary: "Heavy-duty, six-servo multi-DOF arm controlled by Arduino Mega through manual analog inputs.",
      problem: "Build a stable multi-joint arm to explore industrial manipulation and coordinated servo motion.",
      architecture: "Arduino Mega 2560 independently controls six servo joints from potentiometer inputs for real-time manual movement.",
      hardware: ["Arduino Mega 2560", "Six servo motors", "Potentiometers", "Robotic arm structure"],
      role: "Designed and assembled the arm and implemented its embedded motion control.",
      challenges: ["Mechanical stability", "Coordinating multiple servo joints", "Integrating the arm structure and controls"],
      metrics: ["6 independently controlled servos", "Manual real-time joint control"],
      images: ["assets/projects/arm-hand.jpg", "assets/projects/arm-testing.jpg", "assets/projects/arm-liion.jpg"], video: "", github: "https://github.com/koushikmvkk-gif/BUJA-Heavy-Duty-Robotic-Arm-Arduino_Mega_Controlled-"
    },
    {
      id: "drain-gard", title: "Drain-Gard", category: "IoT/Embedded", tags: ["IoT", "Embedded", "Monitoring"],
      summary: "IoT-based drainage and manhole monitoring system for sensing water level, pressure and environmental conditions.",
      problem: "Monitor drainage conditions and provide remote alerts to help identify overflow and blockage risks.",
      architecture: "Embedded controllers collect sensor readings, display local status, and send monitoring data over Wi-Fi; an ESP32-CAM adds visual monitoring.",
      hardware: ["Arduino Nano", "NodeMCU ESP8266", "ESP32-CAM", "Water-level and pressure sensors", "OLED"],
      role: "Developed the embedded firmware, sensor integration, display and IoT connectivity.",
      challenges: ["Processing multiple sensor streams", "Combining local monitoring with remote connectivity"],
      metrics: ["Live remote monitoring", "Visual monitoring"],
      images: ["assets/projects/rover-env-data.jpg"], video: "", github: "https://github.com/koushikmvkk-gif/Drain-Gard-Smart-Drainage-Manhole-Monitoring-System-IoT-"
    },
    {
      id: "line-follower", title: "Line Follower", category: "Robotics", tags: ["Arduino Nano", "IR Sensors", "Autonomous Robot"],
      summary: "Arduino Nano robot follows a marked track using infrared sensors and differential-drive motor control.",
      problem: "Build a compact autonomous robot that can detect a line and steer along a predefined route.",
      architecture: "IR sensors provide line-position readings to the controller, which adjusts the drive motors to stay on the track.",
      hardware: ["Arduino Nano", "IR sensors", "DC motors", "Motor driver"],
      role: "Built and programmed the line-following robot for track navigation.",
      challenges: ["Reading the line consistently", "Adjusting motor response to keep the robot on course"],
      metrics: ["1st Place — Robomania 2K25 Line Following Robot"],
      images: ["assets/projects/line-follower.jpg", "assets/projects/ir-line-follower.jpg"], video: "", github: ""
    },
    {
      id: "rc-car", title: "RC Car", category: "Robotics", tags: ["Wireless Control", "Embedded Systems"],
      summary: "Wireless RC car and rover builds using embedded controllers, motor drivers and mobile robot chassis.",
      problem: "Explore reliable remote movement control for small mobile robots.",
      architecture: "The portfolio gallery contains RC car and rover builds; the repository collection includes Bluetooth-controlled Arduino and Wi-Fi-controlled NodeMCU variants.",
      hardware: ["Arduino Uno", "NodeMCU ESP8266", "Bluetooth module", "DC motors", "Motor driver"],
      role: "Built and tested wireless RC car prototypes.",
      challenges: ["Driving the motors from wireless commands", "Integrating controller, motor driver and chassis"],
      metrics: ["Bluetooth and Wi-Fi control variants"],
      images: ["assets/projects/bluetooth-car.jpg", "assets/projects/rc-rovers.jpg", "assets/projects/rover-4wd-arm.jpg"], video: "", github: ""
    },
    {
      id: "universal-remote", title: "ESP32 Universal Robot Remote", category: "Robotics", tags: ["ESP32", "Bluetooth", "Wi-Fi", "Gesture Control"],
      summary: "Universal handheld controller for robot platforms with gesture input and wireless control over Bluetooth and Wi-Fi.",
      problem: "Provide one flexible controller for operating different robotic platforms using hand gestures and wireless commands.",
      architecture: "An ESP32-based controller reads gesture input from an IMU and sends movement commands wirelessly to a compatible robot receiver.",
      hardware: ["ESP32", "MPU9250 IMU", "Bluetooth", "Wi-Fi"],
      role: "Designed and integrated the gesture-based universal robot control system.",
      challenges: ["Mapping hand gestures to robot commands", "Supporting wireless control modes across platforms"],
      metrics: ["Gesture-based control", "Bluetooth and Wi-Fi"],
      images: ["assets/projects/esp32-controller.jpg"], video: "", github: "https://github.com/koushikmvkk-gif/WU-RC-Remote-Universal-WiFi-Robotic-Controller-with-Gesture-Control-"
    },
    {
      id: "face-recognition", title: "Face Recognition Model", category: "Edge AI", tags: ["Computer Vision", "Face Recognition"],
      summary: "Live face-recognition interface displays a detected face, identity label and frame-rate indicator.",
      problem: "Recognize a face from a live camera feed and show the detection result in the application.",
      architecture: "A camera feed is processed by the face-recognition application; the supplied screenshots show the live video view, identity label and FPS overlay.",
      hardware: ["Camera", "Computer vision software"],
      role: "Built a face-recognition model and its live-view application.",
      challenges: ["Detecting and identifying a face in a live image stream", "Displaying recognition results alongside video"],
      metrics: ["Live face detection and identity label", "FPS indicator in the interface"],
      images: ["assets/projects/face-recognition-live-1.jpeg", "assets/projects/face-recognition-live-2.jpeg"], video: "", github: ""
    }
  ],

  // ---------- ACHIEVEMENTS (newest first) ----------
  achievements: [
    { date: "2026", title: "Smart India Hackathon 2026", detail: "Environmental intelligence network (Hardware, Disaster Management).", type: "Hackathon", image: "" },
    { date: "May 2026", title: "1st Place — Robo Race (Pick and Place)", detail: "MECHTECH-2K26, national-level technical symposium by the Department of Mechanical Engineering, Sri Sairam College of Engineering, 14 May 2026.", type: "Award", image: "assets/certificates/ach-mechtech-2k26.jpg" },
    { date: "2025–26", title: "Student coordinator and speaker, department club activities", detail: "Led an Edge AI session (25 Mar 2026), Line Following Robot training (18 Mar 2026), a GitHub workshop (Oct 2025), an Arduino workshop (1 Oct 2026) and a school outreach program (23 Feb 2026).", type: "Leadership", image: "" },
    { date: "Oct 2025", title: "1st Prize — Robo Race", detail: "Pradyut Parva-2 (IEEE Day 2025), Sri Sairam College of Engineering, 14–15 October 2025.", type: "Award", image: "assets/certificates/ach-ieee-day-2025.jpg" },
    { date: "May 2025", title: "2nd Place — CAD Competition", detail: "Department of Mechatronics Engineering with the CAD Club, The Oxford College of Engineering, 6 May 2025.", type: "Award", image: "assets/certificates/ach-cad-competition-2025.jpg" },
    { date: "Mar 2025", title: "1st Place — Line Following Robot", detail: "Robomania 2K25, Rattle Bots Club, Channabasaveshwara Institute of Technology, Gubbi, 27 March 2025.", type: "Award", image: "assets/certificates/ach-robomania-2025.jpg" },
    { date: "Feb 2024", title: "1st Position — Eco Art Reimagined", detail: "Science Week 2k24, The Oxford College of Engineering, 26 February 2024.", type: "Award", image: "assets/certificates/ach-eco-art-2024.jpg" },
    { date: "Feb 2024", title: "2nd Position — SCI Sprint", detail: "Science Week 2k24, The Oxford College of Engineering, 24 February 2024.", type: "Award", image: "assets/certificates/ach-sci-sprint-2024.jpg" },
    { date: "Dec 2023", title: "2nd Place — Technical Quiz", detail: "OXYIGNITE-2K23, The Oxford College of Engineering, 22 December 2023.", type: "Award", image: "assets/certificates/ach-oxyignite-2023.jpg" }
  ],

  // ---------- CERTIFICATES ----------
  // image = certificate picture in assets/certificates, url = verification link, note = optional one-line detail.
  certificates: [
    { title: "Edge AI for Microcontrollers", issuer: "Edge Impulse · Coursera", date: "Mar 2026", image: "assets/certificates/edge-ai-microcontrollers.jpg", url: "https://coursera.org/verify/specialization/GGB2G47J1NYC", note: "Specialization: Edge AI Fundamentals, Introduction to Embedded ML, Computer Vision with Embedded ML." },
    { title: "Robotic Process Automation (RPA) Specialization", issuer: "UiPath · Coursera", date: "Mar 2026", image: "assets/certificates/rpa-specialization.jpg", url: "https://coursera.org/verify/specialization/2STGL2CRT2Y2", note: "6 courses, from UiPath basics and UI automation to Orchestrator and capstone projects." },
    { title: "Apply OpenCV for Real-Time Computer Vision Projects", issuer: "EDUCBA · Coursera", date: "Mar 2026", image: "assets/certificates/opencv-specialization.jpg", url: "https://coursera.org/verify/specialization/VA9M29AUMRW5", note: "5 courses: OpenCV fundamentals, video analysis, face detection, face recognition and hand gesture recognition." },
    { title: "Generative AI for Growth Marketing", issuer: "IBM and Starweaver · Coursera", date: "Mar 2026", image: "assets/certificates/genai-growth-marketing.jpg", url: "https://coursera.org/verify/specialization/5N2WYLWKZVXV", note: "3 courses including Generative AI: Introduction and Applications and Prompt Engineering Basics." },
    { title: "Mastering KiCad: Open-Source PCB Design for Beginners", issuer: "Coursera", date: "Mar 2026", image: "assets/certificates/kicad.jpg", url: "https://coursera.org/verify/JBX5ZPFDXRYP", note: "" },
    { title: "Build a Machine Learning Image Classifier with Python", issuer: "Coursera Project Network", date: "Feb 2026", image: "assets/certificates/ml-image-classifier.jpg", url: "https://coursera.org/verify/EGXS60M2G899", note: "Guided project certificate." },
    { title: "Microrobotics (NPTEL Elite)", issuer: "NPTEL · IIT Indore", date: "Jul–Oct 2026", image: "assets/certificates/nptel-microrobotics.jpg", url: "", note: "12-week course, consolidated score 79%, 4 credits recommended. Verify with the QR code on the certificate." }
  ],

  // ---------- WORKSHOP & BUILD GALLERY ----------
  // tag is used for the filter buttons (any words you like)
  gallery: [
    { image: "assets/workshop/arduino-workshop.jpg", caption: "Introduction to Arduino: From Ideas to Innovative Prototypes", event: "Workshop, 1 Oct 2026 (resource person)", tag: "Teaching" },
    { image: "assets/workshop/edge-ai-session.jpg", caption: "Edge AI club activity (speaker)", event: "Mechatronics Dept. with MERA Club, 25 Mar 2026", tag: "Teaching" },
    { image: "assets/workshop/line-following-training.jpg", caption: "Line Following Robot training (student coordinator)", event: "Mechatronics Dept., 18 Mar 2026", tag: "Teaching" },
    { image: "assets/workshop/git-it-done.jpg", caption: "Git It Done! GitHub workshop (host)", event: "Mechatronics Dept. with MERA Club, Oct 2025", tag: "Teaching" },
    { image: "assets/workshop/outreach-poster.jpg", caption: "Innovation and Entrepreneurship Outreach Program in schools", event: "Student coordinator, 23 Feb 2026", tag: "Teaching" },
    { image: "assets/workshop/outreach-demo.jpg", caption: "Robot demo at the school outreach program", event: "The Oxford Senior Secondary School, 23 Feb 2026", tag: "Teaching" },
    { image: "assets/projects/hexapod.jpg", caption: "Hexapod: 3D-printed chassis & legs", event: "Hexapod", tag: "Hexapod" },
    { image: "assets/projects/hexapod-walking.jpg", caption: "Early walking prototype", event: "Hexapod", tag: "Hexapod" },
    { image: "assets/projects/walle-arms-raised.jpg", caption: "WALL-E with raised gripper arms", event: "WALL-E", tag: "WALL-E" },
    { image: "assets/projects/walle-led-face.jpg", caption: "LED-matrix face on a servo neck", event: "WALL-E", tag: "WALL-E" },
    { image: "assets/projects/walle-pi-camera.jpg", caption: "Pi camera and lowered grippers", event: "WALL-E", tag: "WALL-E" },
    { image: "assets/projects/walle-esp32-board.jpg", caption: "ESP32 LED-matrix face board", event: "WALL-E", tag: "WALL-E" },
    { image: "assets/projects/arm-hand.jpg", caption: "Humanoid-scale robotic arm and hand", event: "Robotic Arm", tag: "Robotic Arms" },
    { image: "assets/projects/arm-testing.jpg", caption: "Testing the arm", event: "Robotic Arm", tag: "Robotic Arms" },
    { image: "assets/projects/arm-pot-control.jpg", caption: "Potentiometer control with Arduino", event: "Robotic Arm", tag: "Robotic Arms" },
    { image: "assets/projects/servo-arm-4dof.jpg", caption: "4-DOF servo arm", event: "Robotic Arm", tag: "Robotic Arms" },
    { image: "assets/projects/rover-esp32cam.jpg", caption: "ESP32-CAM + Nano environment rover", event: "Rover", tag: "Rovers" },
    { image: "assets/projects/rover-env-data.jpg", caption: "Live temperature, humidity and distance on OLED", event: "Rover", tag: "Rovers" },
    { image: "assets/projects/rover-4wd-arm.jpg", caption: "4WD rover with arm", event: "Rover", tag: "Rovers" },
    { image: "assets/projects/crane-car.jpg", caption: "Crane car", event: "Rover", tag: "Rovers" },
    { image: "assets/projects/esp32-controller.jpg", caption: "ESP32 handheld controller (OLED, D-pad, IMU)", event: "Controller", tag: "Rovers" },
    { image: "assets/projects/line-follower.jpg", caption: "Line follower on track", event: "Competition", tag: "Line Followers" },
    { image: "assets/projects/ir-line-follower.jpg", caption: "5-sensor IR line follower", event: "Competition", tag: "Line Followers" },
    { image: "assets/projects/rc-rovers.jpg", caption: "RC rovers, outdoor test", event: "Rover", tag: "Rovers" },
    { image: "assets/projects/tracked-chassis.jpg", caption: "Tracked chassis", event: "Rover", tag: "Rovers" },
    { image: "assets/projects/component-bench.jpg", caption: "Component bench", event: "Workshop", tag: "Workshop" },
    { image: "assets/workshop/award.jpg", caption: "Receiving a trophy at an award ceremony", event: "Add event name", tag: "Events" },
    { image: "assets/workshop/oxygnit-stage.jpg", caption: "Speaking on stage at OXYGNIT", event: "OXYGNIT 2K2x (add year)", tag: "Events" }
  ]
};
