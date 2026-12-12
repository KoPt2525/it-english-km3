/* КМ-3 · IT English — 68 вопросов и ответов */
const DAYS = [
  {
    n: 1,
    title: "Железо и архитектура ПК",
    short: "Железо",
    range: "Вопросы 1–12",
    color: "#3b82f6",
    soft: "rgba(59, 130, 246, .10)",
    groups: [
      {
        kind: "Опора",
        src: "Unit 3(I), Text A",
        name: "What is a computer?",
        items: [
          {
            q: "What does a computer do with data, and what are the main stages of data processing?",
            a: `<p>A computer is an electronic machine that accepts data in a certain form, processes the data, and gives the results of the processing in a specified format as information.</p>
<p>The text describes three main stages of data processing:</p>
<ol>
<li><strong>Input:</strong> data is fed into the computer’s memory.</li>
<li><strong>Processing:</strong> the program is run, the computer performs a set of instructions and processes the data.</li>
<li><strong>Output:</strong> the results are shown on the screen or in printed form.</li>
</ol>`
          },
          {
            q: "What are the main components of computer hardware, and what general functions do they perform?",
            a: `<p>Computer hardware has three basic sections:</p>
<ul>
<li><strong>The central processing unit (CPU):</strong> executes program instructions and coordinates the activities of all the other units. It is the “brain” of the computer.</li>
<li><strong>Main memory:</strong> a collection of RAM chips that holds the instructions and data which are being processed by the CPU.</li>
<li><strong>Peripherals:</strong> the physical units attached to the computer, including storage devices and input/output devices.</li>
</ul>
<p>Storage devices (hard drives, DVD drives, flash drives) provide permanent storage of both data and programs. Input devices (keyboard, mouse) enable data to go into the computer’s memory. Output devices (monitor, printer) enable us to extract the finished product from the system. Ports on the front panel allow communication between the computer and the devices.</p>`
          },
          {
            q: "What are peripherals, and how can peripheral devices be classified according to their functions?",
            a: `<p>Peripherals are the physical units attached to the computer. They include storage devices and input/output devices, so according to their functions they fall into three groups:</p>
<ul>
<li><strong>Storage devices:</strong> hard drives, DVD drives and flash drives. They provide permanent storage of both data and programs, and disk drives read and write data on disks.</li>
<li><strong>Input devices:</strong> the mouse, keyboard, scanner, digital camera, modem, etc. They enable data to go into the computer’s memory.</li>
<li><strong>Output devices:</strong> the monitor and printer. They enable us to extract the finished product from the system — the output is shown on the monitor or printed on paper.</li>
</ul>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 1 · Unit 2(I), Task 8",
        name: "Different Types of Computers",
        items: [
          {
            q: "What are the main advantages and disadvantages of desktop computers compared with laptops and tablets?",
            a: `<ul>
<li><strong>Desktop computers</strong> are not portable: you cannot just pick up and go anywhere with them. What you sacrifice in portability you gain on the hardware side — the computer case allows a lot more customization options for the computer’s internals. Another great thing is that desktops have a detached keyboard. These are the main benefits of a desktop computer.</li>
<li><strong>Laptops</strong> are powered in two different ways (mains power and battery), so using mains power does not drain the battery.</li>
<li><strong>Tablets</strong> are handheld, which is their main benefit. Their main downside is that they typically use a mobile operating system: what you gain in portability you lose in functionality.</li>
</ul>`
          },
          {
            q: "Why are laptops and tablets more portable than desktop computers, and what limitations come with this portability?",
            a: `<p>Laptops and tablets are more portable because they are designed to be carried: a laptop can run from a battery as well as from the mains, and a tablet is handheld. The limitations are that a desktop gives more hardware customization and a detached keyboard, a tablet uses a mobile operating system instead of a full desktop OS, and in general what you gain in portability you lose in functionality.</p>`
          },
          {
            q: "What are servers used for, and how do they make sharing and accessing information more efficient?",
            a: `<p>Servers are used to store and share information. On a business level they are used to store and share files, and they are also the machines that serve the content people access — for example, the server whose information you access to watch videos. This is much faster than running a USB stick around the office and emailing files back and forth.</p>`
          }
        ]
      },
      {
        kind: "Опора",
        src: "Unit 3(I), Text C",
        name: "What is inside a PC?",
        items: [
          {
            q: "What are the main components of the CPU, and what does each of them do?",
            a: `<p>The processor (CPU) consists of three main parts:</p>
<ul>
<li><strong>Control unit:</strong> examines the instructions in the user’s program, interprets each instruction and causes the circuits and the rest of the components (monitor, disk drives, etc.) to execute the functions specified.</li>
<li><strong>Arithmetic logic unit (ALU):</strong> performs mathematical calculations (+, −, etc.) and logical operations (AND, OR, NOT).</li>
<li><strong>Registers:</strong> high-speed units of memory used to store and control data. The program counter (PC) keeps track of the next instruction to be performed; the instruction register (IR) holds the instruction that is being executed.</li>
</ul>`
          },
          {
            q: "What is the system clock, and how does clock speed affect the operation of the CPU?",
            a: `<p>The system clock sends out signals at fixed intervals to measure and synchronize the flow of data. Clock speed is measured in gigahertz (GHz). A CPU running at 4 GHz performs four thousand million hertz, or cycles, per second, which enables a PC to handle the most demanding applications. The power and performance of a computer is partly determined by the speed of its processor.</p>`
          },
          {
            q: "What is the motherboard, and how does it connect the main components of a computer? What are expansion slots?",
            a: `<p>The motherboard is the main circuit board inside the system. It contains the processor, the memory chips, expansion slots and controllers for peripherals, connected by buses — electrical channels that allow devices inside the computer to communicate with each other. The front side bus, for example, carries all data that passes from the CPU to other devices. Bus width determines how much data can be transmitted: a 64-bit bus can transmit 64 bits of data.</p>
<p>Expansion slots allow users to install expansion cards, adding features such as sound, memory and network capabilities.</p>`
          },
          {
            q: "What is the difference between RAM and ROM?",
            a: `<ul>
<li><strong>RAM (random access memory)</strong> is volatile: its information is lost when the computer is turned off. When the user runs a program, the CPU looks for it on the hard disk and transfers a copy into the RAM chips, where the programs and data are loaded in order to be processed. RAM capacity can be expanded by adding extra chips.</li>
<li><strong>ROM (read-only memory)</strong> is non-volatile and contains instructions and routines for the basic operations of the CPU. The BIOS uses ROM to control communication with peripherals.</li>
</ul>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 2 · Unit 3(I), Task 5",
        name: "Inside Your Computer",
        items: [
          {
            q: "What are the main elements of computer architecture mentioned in the video, and how do they work together to run programs?",
            a: `<p>The main elements of computer architecture mentioned in the video are peripherals, the BIOS, the CPU, programs and memory. Programs are sets of instructions held in memory in binary form (ones and zeroes). The CPU retrieves instructions from memory and executes them at gigahertz speeds, handling billions of operations per second, while the BIOS (Basic Input/Output System) provides basic input/output control and works with the peripherals.</p>`
          },
          {
            q: "What is BIOS, and what role does it play when a computer starts working?",
            a: `<p>BIOS stands for <strong>Basic Input/Output System</strong>. It is one of the core architectural elements of a computer, alongside peripherals, the CPU, programs and memory. The BIOS uses ROM to control communication with peripherals — it contains the basic instructions and routines for the CPU’s basic operations and provides basic input/output control.</p>`
          }
        ]
      }
    ]
  },
  {
    n: 2,
    title: "Софт и операционные системы",
    short: "Софт",
    range: "Вопросы 13–24",
    color: "#8b5cf6",
    soft: "rgba(139, 92, 246, .10)",
    groups: [
      {
        kind: "Опора",
        src: "Unit 6(I), Text A",
        name: "Types of Software",
        items: [
          {
            q: "What are the differences between system software and application software? What examples of system software and application software were mentioned in the text?",
            a: `<p>Software is a set of instructions, rules or programs used to operate a computer system and instruct it to carry out specific tasks. It is classified into two main categories:</p>
<ul>
<li><strong>System software</strong> is general-purpose software used to operate computer hardware. It acts as an interface between application programs and computer hardware, manages system resources and provides a platform for application software to run.</li>
<li><strong>Application software</strong> is specific-purpose software designed to help the user perform a specific task. It runs in the front end, cannot run on its own and requires the platform created by system software.</li>
</ul>
<p><strong>Examples of system software:</strong> operating systems, firmware (stored in ROM) and device drivers.<br><strong>Examples of application software:</strong> word processors (MS Word, Google Docs), database software (Oracle, MySQL) and web browsers (Google Chrome, Internet Explorer).</p>`
          },
          {
            q: "What functions does system software perform in a computer system?",
            a: `<p>System software operates computer hardware and acts as an interface between application programs and computer hardware. It manages the system resources and provides a platform for application software to run. It is usually written in low-level languages such as assembly so that it can interact with the hardware at the maximum possible speed and provide an effective platform for application programs.</p>`
          },
          {
            q: "What is an operating system, and why is it essential for application programs to run?",
            a: `<p>An operating system is system software that acts as an intermediary between application programs and computer hardware. An application package does not communicate directly with the hardware: the user interacts with the application, the application communicates with the operating system, and the operating system communicates with the hardware. The OS manages the computer’s hardware resources (such as the CPU and memory), establishes a user interface and provides an environment for application programs to run.</p>`
          },
          {
            q: "What types of application software are described in the course, and what kinds of tasks are they designed for?",
            a: `<p>The most common types of application software described in the text are:</p>
<ul>
<li><strong>Word processors</strong> — used to create documents as well as edit, format and output text (e.g. MS Word, Google Docs).</li>
<li><strong>Database software</strong> — helps in creating and managing databases (e.g. Oracle, MySQL).</li>
<li><strong>Web browsers</strong> — mainly used for surfing the Internet, helping the user find specific web addresses or retrieve data across the web (e.g. Google Chrome, Internet Explorer).</li>
</ul>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 3 · Unit 6(I), Task 4",
        name: "What is System Software and What Does it Do?",
        items: [
          {
            q: "What types of programs, besides the operating system, can be considered system software? Give examples and explain their purposes.",
            a: `<p>Apart from an operating system, system software includes the basic input/output system (BIOS), the boot program, an assembler, device drivers and other system utilities.</p>
<ul>
<li><strong>BIOS and the boot program:</strong> start and maintain the computer’s basic functions and provide basic input/output control.</li>
<li><strong>Assembler:</strong> translates assembly-language instructions into machine code.</li>
<li><strong>Device drivers:</strong> control specific hardware of the computer system.</li>
<li><strong>System utilities:</strong> maintain the system and its basic functions.</li>
</ul>`
          },
          {
            q: "Why is system software often written in low-level languages, and how is this related to its interaction with hardware?",
            a: `<p>System software is usually written in low-level languages, such as assembly languages, so that it can interact with the hardware at the maximum possible speed and provide an effective platform for application programs. It is close to the system — connected directly to the computer hardware — and must be high-speed to support high-level software.</p>`
          }
        ]
      },
      {
        kind: "Опора",
        src: "Unit 6(I), Texts B, C",
        name: "Operating Systems: Hidden Software · Open-source software",
        items: [
          {
            q: "What are the main functions of an operating system?",
            a: `<p>An operating system has three main functions:</p>
<ol>
<li>Managing the computer’s hardware resources, such as the central processing unit, memory and other devices.</li>
<li>Establishing a user interface.</li>
<li>Providing an environment for application programs to run.</li>
</ol>`
          },
          {
            q: "What is multitasking? What two types of multitasking are mentioned in the text? What is the difference between the two?",
            a: `<p>Multitasking is the ability of an operating system to execute more than one program at a time by switching between tasks. Such systems are also called time-sharing systems because the available processor time is divided between multiple processes, which are repeatedly interrupted at time intervals by the task scheduling subsystem of the operating system.</p>
<p>There are two types:</p>
<ul>
<li><strong>Preemptive multitasking:</strong> the operating system allocates a time slice, or quantum, to each process and decides how long a process runs before another process uses the CPU. Depending on a task’s criticality and priority, additional time may be allocated; OS background tasks may receive larger time slices than foreground tasks.</li>
<li><strong>Cooperative multitasking:</strong> the operating system never initiates switching between processes. A task uses the CPU resources until it voluntarily gives them up to another task; all processes must cooperate for the scheduling scheme to work.</li>
</ul>`
          },
          {
            q: "What are the differences between a command-line interface and a graphical user interface?",
            a: `<ul>
<li><strong>CLI (Command Line Interface):</strong> the user runs a program by typing a command and pressing Enter; the command is processed and the output is displayed on the screen. Only a keyboard is needed because pointing devices are not used. Unix is a command-driven operating system mostly used on large multi-user multi-tasking mainframe computers.</li>
<li><strong>GUI (Graphical User Interface):</strong> the user uses a mouse to click on icons on the screen or chooses commands from a menu. Its distinctive feature is the WIMP environment: windows, icons, menus and pointer. The first computer with a GUI and a mouse was produced by Apple in 1984; Microsoft later launched Windows. The GUI is easier to work with because it is graphics-based, but it is slower and consumes more memory than the CLI.</li>
</ul>`
          },
          {
            q: "What are the main advantages of open-source software for users and developers?",
            a: `<p>Open-source software is usually cheaper or free, but the main advantage is freedom from software vendors: organizations do not have to follow the vendor’s decisions, and anyone can study and modify the open-source code. With proprietary software, the vendor controls software updates and users cannot add features themselves.</p>
<p>Open-source operating systems also have plenty of office software, such as word processors and spreadsheets, that works well; only in special areas such as graphics design is proprietary software clearly better.</p>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 4 · Unit 6(I), Task 7",
        name: "Operating Systems 1 — Introduction",
        items: [
          {
            q: "What are the roles of the memory manager and the process manager in an operating system?",
            a: `<ul>
<li><strong>Memory manager:</strong> in charge of the main memory. It scans every request for memory space, checks whether the request is valid, and allows allocation of memory spaces that are not already taken up.</li>
<li><strong>Process manager:</strong> decides how to allocate the CPU resources and keeps track of the status of each process.</li>
</ul>`
          },
          {
            q: "What functions do the device manager and file manager perform in an operating system?",
            a: `<ul>
<li><strong>Device manager:</strong> monitors every device, channel and control unit, and looks for the most efficient way to allocate all the system devices connected to the computer.</li>
<li><strong>File manager:</strong> checks every type of file on the system and sets permissions so that certain users can only see certain files.</li>
</ul>`
          }
        ]
      }
    ]
  },
  {
    n: 3,
    title: "Языки программирования и сети",
    short: "Код и сети",
    range: "Вопросы 25–36",
    color: "#14b8a6",
    soft: "rgba(20, 184, 166, .10)",
    groups: [
      {
        kind: "Опора",
        src: "Unit 3(II), Texts B, D",
        name: "Programming Languages · Object-Oriented Programming",
        items: [
          {
            q: "Why are different levels of programming languages needed, and how do low-level and high-level languages differ?",
            a: `<p>Computers can understand directly only machine code, which consists of 1s and 0s (binary code), but machine code is too difficult to write. For this reason symbolic languages are used, for example assembly languages, which use abbreviations such as ADD, SUB and MUL; an assembler translates them into machine code.</p>
<ul>
<li><strong>Low-level languages</strong> (machine code and assembly) are closer to the hardware. They are quite complex and restricted to particular machines.</li>
<li><strong>High-level languages</strong> were designed to make programs easier to write and to overcome the problem of intercommunication between different types of computer. They are closer to English (FORTRAN, BASIC, PASCAL, C, C++, Java, Python), but programs written in them must be translated into machine code by a compiler or an interpreter.</li>
</ul>`
          },
          {
            q: "What is the difference between a compiler, an interpreter, and an assembler?",
            a: `<ul>
<li><strong>Compiler:</strong> translates the source code into object code — it converts the entire program into machine code in one go.</li>
<li><strong>Interpreter:</strong> translates the source code line by line as the program is running.</li>
<li><strong>Assembler:</strong> translates assembly-language instructions into machine code.</li>
</ul>`
          },
          {
            q: "What are the three main principles behind OOP? Talk about each of them.",
            a: `<p>Object-Oriented Programming is based on three principles:</p>
<ul>
<li><strong>Encapsulation:</strong> bundling data and program instructions into modules called “objects”. For example, an icon on the screen can be an object that holds the properties of triangles together with the instructions that are executed when the user selects it.</li>
<li><strong>Inheritance:</strong> defining one class of objects and a specific instance of this class that automatically inherits all its properties. For example, “Squares” (a rectangle with equal sides) inherits “Has 4 sides” and “Contains 4 right angles” from “Rectangles”.</li>
<li><strong>Polymorphism:</strong> different objects can receive the same instructions but deal with them in different ways. For example, right-clicking “Right triangle” and “Equilateral triangle” can produce different voice explanations of their properties.</li>
</ul>
<p>Together, encapsulation, inheritance and polymorphism lead to code reusability: new programs can be assembled from a library of objects, which makes development and maintenance faster.</p>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 5 · Unit 3(II), Task 6",
        name: "5 Best Programming Languages to Learn",
        items: [
          {
            q: "What advantages of Java are emphasized in the video?",
            a: `<p>Java has a large community, repositories and support, and it is widely used across software frameworks, mobile applications, big data and operating systems. In the video’s ranking it is the second-best language to learn.</p>`
          },
          {
            q: "What features actually make Python so popular?",
            a: `<p>Python was built around simplicity: it is not verbose, has a very simple syntax, shares strong operational credibility similar to Java, and has a strong presence in data science and data analysis. A common misconception is that Python is one of the newest languages, when in fact it is a veteran language older than Java. In the video’s ranking it is the best language to learn.</p>`
          },
          {
            q: "Why is JavaScript so important?",
            a: `<p>JavaScript has changed the face of the Internet. In the video’s ranking it is the third-best language to learn.</p>`
          }
        ]
      },
      {
        kind: "Опора",
        src: "Unit 7(I), Text B, Task 8",
        name: "Types of Networks · Network Hardware",
        items: [
          {
            q: "What is network topology, and how do bus, star, ring, and mesh topologies differ? What other topologies can you name?",
            a: `<p>A network topology is the configuration of the elements of a network. The typical topologies are bus, mesh, ring, star, tree and hybrid.</p>
<ul>
<li><strong>Bus:</strong> all nodes are connected to a single cable that acts as the backbone. It is simple to establish and extend, and the failure of one node does not affect the rest, but if the backbone cable is damaged the whole network may fail, and all nodes can access all transmitted data, which compromises security.</li>
<li><strong>Star:</strong> all devices are connected to the central node and all data goes through it. Each node has a separate connection, so one failed node or link does not affect the whole network; however, if the central computer is damaged, all connected devices lose their network connection.</li>
<li><strong>Ring:</strong> each device is connected to its neighbouring node in a ring. Setup is easy and scalability is fast, but data moves sequentially in one direction, private transmission between two computers is impossible, and if one workstation shuts down the entire network goes down.</li>
<li><strong>Mesh:</strong> all devices are linked directly to each other, which gives high reliability: if a segment fails, traffic is rerouted through other connections. Installation is very expensive, and bandwidth issues can occur because of redundant connections.</li>
<li><strong>Tree:</strong> computers are connected like the branches of a tree; it is a combination of bus and star topologies and offers better flexibility and scalability.</li>
<li><strong>Hybrid:</strong> a mix of bus, mesh, ring, star and tree topologies, depending on the company’s needs.</li>
</ul>`
          },
          {
            q: "What are the main advantages and disadvantages of wired and wireless networks?",
            a: `<ul>
<li><strong>Wired networks</strong> use coaxial or twisted-pair cables, and high-speed fibre-optic cables for longer distances. They have higher bandwidth capacity, so more data can be transferred at faster speeds, and they are more secure because unauthorized users cannot intercept the signal without physical access to the network.</li>
<li><strong>Wireless networks</strong> use electromagnetic waves such as radio waves (satellite, WiMAX, Wi-Fi, Bluetooth, GSM). They let users move around the premises, but the signal can weaken with distance from the router, and obstacles such as walls and furniture can interrupt it.</li>
</ul>`
          },
          {
            q: "What is the difference between a hub and a switch in the way they handle network traffic? What does a router do, and how is its function different from that of a switch?",
            a: `<ul>
<li><strong>Hub vs switch:</strong> a hub broadcasts data to every computer or Ethernet-based device connected to it without restriction. A switch is more intelligent: it inspects packets, determines the source and destination address and routes them accordingly. A hub works at Layer 1 of the OSI model, a switch at Layer 2.</li>
<li><strong>Router vs switch:</strong> a router connects two or more packet-switched networks. It manages traffic between these networks by forwarding data packets to their intended IP addresses and allows multiple devices to use the same Internet connection (OSI Layer 3). A switch connects devices within a network and forwards packets by their source and destination addresses (Layer 2).</li>
</ul>`
          },
          {
            q: "How can the choice of network architecture and topology affect network reliability and performance?",
            a: `<p>The choice of architecture and topology affects both reliability and performance. In a client-server network one computer acts as a server and stores and distributes data to the other nodes, while in a peer-to-peer network all computers have the same capabilities and share files and peripherals without a separate server.</p>
<p>In general, the more interconnections there are, the more robust the network is, but the more expensive it is to install. A bus network depends on a single backbone cable, so damage to it can bring down the whole network. A star network isolates the failure of one node or link, but the central node is a single point of failure. In a ring, one workstation shutting down brings down the entire network. A mesh network is the most reliable because traffic can be rerouted, but it is expensive and may suffer from bandwidth issues due to redundant connections.</p>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 6 · Unit 7(I), Task 6",
        name: "Network Topologies",
        items: [
          {
            q: "Why is mesh topology considered highly reliable, and what is the main disadvantage of this topology?",
            a: `<p>Mesh topology is highly reliable because all devices are linked directly to each other, so when a segment of the network fails, traffic can be rerouted through other connections to avoid the damaged component; large wide-area networks such as the Internet rely on mesh-style interconnections for this fault tolerance. Its main disadvantages are very high installation expenses and possible bandwidth issues caused by redundant connections.</p>`
          },
          {
            q: "What is the role of the central device in a star topology, and what happens if this device fails?",
            a: `<p>In a star topology all devices are connected to the central node, and all data goes through it. Each node has a separate connection, so the failure of one node or its link does not affect the entire network. However, the central device is a single point of failure: if the central computer (hub or switch) gets damaged, all the devices connected to it will have no network connection.</p>`
          }
        ]
      }
    ]
  },
  {
    n: 4,
    title: "Интернет и поисковики",
    short: "Интернет",
    range: "Вопросы 37–52",
    color: "#f59e0b",
    soft: "rgba(245, 158, 11, .11)",
    groups: [
      {
        kind: "Опора",
        src: "Unit 1(II), Texts A, C",
        name: "How to get access to the Internet · The TCP/IP model",
        items: [
          {
            q: "Why can fiber-optic connections transmit data faster and over longer distances than copper cables?",
            a: `<p>Fiber-optic cables send data to and from a computer by harnessing the power of light. They can carry data over long distances with low attenuation and distortion of the light signal, and the light signal uses the binary system (presence of light = 1, absence of light = 0). Fiber-optic cables transfer data faster than copper wiring, which means faster load times and higher-quality streaming. Copper cables, by contrast, can be affected by electromagnetic interference, which weakens the signal.</p>`
          },
          {
            q: "What wired Internet access technologies do you know? Talk about each of them.",
            a: `<ul>
<li><strong>Dial-up:</strong> an older, slower connection set up by dialling a phone number. It uses the same frequency for voice and data over the copper telephone wire, so only one service can be provided at a time — you cannot use the phone and browse the Internet simultaneously.</li>
<li><strong>DSL (Digital Subscriber Line):</strong> uses standard telephone lines but carries digital signals rather than analogue ones, utilizing the full bandwidth of the copper twisted-pair cabling. The DSL signal is pulled out from the phone line and wired separately to a DSL modem; because DSL uses higher frequency bands, it can work simultaneously with wired telephone service. The most common version is ADSL (Asymmetric DSL), where download speed is faster than upload speed; DSL is a low-cost option.</li>
<li><strong>Cable Internet:</strong> uses the infrastructure of cable TV networks. A data signal travels through coaxial cable to a cable modem, which connects to the computer via Ethernet or a Wi-Fi router. It is highly reliable and not subject to storm outages like satellite, but residential cable uses shared bandwidth, so speeds can drop during peak hours.</li>
<li><strong>Fiber-optic Internet:</strong> uses fiber-optic cables instead of copper wires and is incredibly fast, carrying data as light over long distances with low attenuation and distortion.</li>
</ul>`
          },
          {
            q: "What are the differences between dial-up and DSL technologies?",
            a: `<p>A dial-up connection is set up by dialling a phone number. It uses the same frequency to carry voice and data signals over the copper telephone wire, so only one service can be provided at a time: it is impossible to use the phone and browse the Internet at the same time.</p>
<p>DSL also uses the telephone line, but it carries digital signals in higher frequency bands, so it can be delivered simultaneously with wired telephone service and utilizes the full bandwidth of the copper twisted-pair cabling. DSL should not be confused with the older and slower dial-up connection.</p>`
          },
          {
            q: "How do Wi-Fi, cellular, and satellite Internet connections differ from one another?",
            a: `<ul>
<li><strong>Wi-Fi:</strong> uses radio waves to wirelessly connect devices and is commonly applied for local area networking. To get Internet access, a device such as a tablet or smartphone connects over Wi-Fi to a wireless router.</li>
<li><strong>Cellular:</strong> a communication network distributed over land areas called “cells”. Each cell has at least one fixed-location transceiver, more commonly three cell sites; base stations (cell towers) provide coverage used for voice and data. A cell typically uses different frequencies from neighbouring cells to avoid interference and guarantee service quality.</li>
<li><strong>Satellite:</strong> provides access via a geostationary satellite orbiting the Earth. Signals travel long distances up to the satellite and back, which may cause a delay between the request and the answer, though modern technology minimizes this latency. It can provide high-speed Internet where cable or DSL is unavailable, and requires a satellite dish for two-way communication and a modem.</li>
</ul>`
          },
          {
            q: "What are the layers of the TCP/IP model, and what does each layer do?",
            a: `<p>The TCP/IP stack has four layers:</p>
<ol>
<li><strong>Application layer:</strong> the topmost layer; includes the protocols used by most applications for providing user services or exchanging data over the network — HTTP for web browsers and websites, FTP for file transmission, SMTP for email.</li>
<li><strong>Transport layer:</strong> performs host-to-host communication and provides a channel for data transmission between devices; includes TCP and UDP. TCP guarantees delivery through acknowledgements and retransmits missing packets; UDP does not verify the connection and is used for real-time communication such as phone calls.</li>
<li><strong>Internet layer:</strong> responsible for the logical transmission of data over the entire network. IP defines how to address and route each data packet; the origin and destination IP addresses are attached, and each gateway checks the IP address to decide where to forward the message.</li>
<li><strong>Network Interface layer:</strong> the bottom layer; includes the protocols required to deliver data across a physical medium. The best-known protocol here is Ethernet, used in LANs such as offices, homes and universities.</li>
</ol>`
          },
          {
            q: "What is the difference between TCP and UDP, and when might each of them be preferable?",
            a: `<ul>
<li><strong>TCP (Transmission Control Protocol)</strong> guarantees the delivery of data through an acknowledgement and ensures the transmission of missing packets if needed. It is preferable when all data must arrive reliably and in order.</li>
<li><strong>UDP (User Datagram Protocol)</strong> does not verify the connection between the receiving and sending hosts. It is used when real-time communication is needed, for example when making phone calls, because it avoids the delay of acknowledgements and retransmissions.</li>
</ul>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 7 · Unit 1(II), Task 5",
        name: "Cable vs DSL vs Fiber Internet Explained",
        items: [
          {
            q: "What are the main differences between ADSL, SDSL, and VDSL? What do the abbreviations stand for?",
            a: `<ul>
<li><strong>ADSL (Asymmetric Digital Subscriber Line):</strong> asymmetric because the download speed is faster than the upload speed; the most commonly installed DSL technology for Internet access, and a low-cost option.</li>
<li><strong>SDSL (Symmetric Digital Subscriber Line):</strong> provides the same speed for upload and download, which suits businesses that send and receive large amounts of data equally.</li>
<li><strong>VDSL (Very-high-bit-rate Digital Subscriber Line):</strong> the fastest of the three DSL types, providing very high data rates over short copper lines.</li>
</ul>`
          },
          {
            q: "Why is fiber-optic technology used for the backbone of the Internet, and what advantage does it have over copper cables?",
            a: `<p>Fiber-optic cable is used as the backbone of the Internet because it carries digital data as light pulses over a complex network of cables running across land and under the sea. Compared with copper, it transfers data faster and over longer distances with low attenuation and distortion of the light signal, while signals in a copper cable can be affected by electromagnetic interference, which weakens the signal.</p>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 8 · Unit 1(II), Task 7",
        name: "How does the Internet work?",
        items: [
          {
            q: "What is DNS, and how does it help users reach websites using domain names instead of IP addresses?",
            a: `<p>DNS (Domain Name System) is compared in the video to a huge phone book: you look up a name to find the corresponding number. Domain names correspond to IP addresses and act as human-friendly names instead of long sequences of numbers. DNS translates a domain name into its IP address so that the browser can reach the right server.</p>`
          },
          {
            q: "What makes data transfer over the Internet efficient, and how can packets reach their destination even if one route is congested?",
            a: `<p>Data (zeros and ones) is split into small packets with sequence numbers and source and destination IP addresses. Each packet can independently take the best available route, so if one route is congested, packets can travel by another. When the packets arrive, they are reassembled in order; missing packets can be requested again, and protocols govern packet formatting and routing.</p>`
          }
        ]
      },
      {
        kind: "Опора",
        src: "Unit 2(II), Text A · Unit 1(II), Task 13",
        name: "Types of Search Engines · The World Wide Web",
        items: [
          {
            q: "What is the World Wide Web, and how is it different from the Internet?",
            a: `<p>The World Wide Web (WWW), commonly referred to as the Web, is an information system accessible through the Internet in which documents and other web resources are identified by a Uniform Resource Locator (URL). Its resources are accessed through a web browser; the Web is a hypertext-based system, so you can click on keywords or buttons (hyperlinks) that take you to other pages or websites, and browsers understand HTML — a set of instructions that indicates how a web page is formatted and displayed.</p>
<p>The Web is not synonymous with the Internet: the Internet pre-existed the Web and is the network upon which the Web is built. Tim Berners-Lee invented the Web in 1989, wrote the first browser in 1990 at CERN, and the browser was released to other research institutions in 1991 and to the general public in August 1991.</p>`
          },
          {
            q: "What are crawling, indexing, and ranking, and how are these three processes connected?",
            a: `<p>Every crawler-based search engine follows three basic steps before displaying results:</p>
<ol>
<li><strong>Crawling:</strong> the engine creates its listings automatically using a special program called a crawler or spider, which finds new and updated content. Content can be a webpage, image or video, but regardless of format it is discovered by links: the crawler fetches a few webpages and follows the links on them to find new URLs. Data mining techniques define which pages should be crawled and how often; when the crawler finds a new site through a link, it scans the content and passes it for indexing.</li>
<li><strong>Indexing:</strong> the engine processes and stores the information in an index — a massive database of discovered URLs — to be retrieved later when a user enters a query. Indexing identifies the words and expressions that best describe the page; these words are the keywords, and the page is assigned to them.</li>
<li><strong>Ranking:</strong> the engine compares the search string with the indexed pages and orders the results from most relevant to least relevant. This ordering by relevance is ranking; different algorithms calculate relevance, which is why different engines give different results, and the algorithms are constantly evolving.</li>
</ol>
<p>The three processes are connected: crawling discovers content, indexing stores and describes it, and ranking decides which indexed pages to show and in what order.</p>`
          },
          {
            q: "How does a meta-search engine work, and how is it different from an ordinary search engine?",
            a: `<p>A meta-search engine does not have a database of indexed pages of its own. Instead, it sends users’ queries to several other search engines and compiles the top results from each into one overall list. After redundancy is removed, the results are processed, ranked and presented to the user. Examples are Dogpile, MetaCrawler and SavvySearch. An ordinary crawler-based search engine, by contrast, builds and searches its own index.</p>`
          },
          {
            q: "Why can two search engines return different results for the same query?",
            a: `<p>Different search engines use different algorithms to calculate relevance, which is why they give different search results for the same search string. These algorithms are constantly evolving to provide users with the most relevant results.</p>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 9 · Unit 2(II), Tasks 5–6",
        name: "The Internet: How Search Works",
        items: [
          {
            q: "What information can a search engine use to decide how relevant a web page is to a user’s query?",
            a: `<p>A search engine can check whether the search term shows up in the page title, whether all the words show up next to each other, and — as in Google’s algorithm — how many other web pages are linked to a given page. It works from the information recorded in advance by the spider and stored in the search index.</p>`
          },
          {
            q: "Why do search engines constantly update their ranking algorithms?",
            a: `<p>Search programs are always evolving to improve the algorithm so that they return better and faster results than their competitors.</p>`
          }
        ]
      }
    ]
  },
  {
    n: 5,
    title: "Кибербезопасность, вирусы и защита",
    short: "Безопасность",
    range: "Вопросы 53–68",
    color: "#f43f5e",
    soft: "rgba(244, 63, 94, .10)",
    groups: [
      {
        kind: "Опора",
        src: "Unit 5(II), Text A",
        name: "Security and privacy on the Internet",
        items: [
          {
            q: "What is malware, and what are the main types of malware discussed in the course?",
            a: `<p>Malware (malicious software) is software designed to damage, disrupt or gain unauthorized access to a computer system. The main types discussed in the course are:</p>
<ul>
<li><strong>Viruses:</strong> malicious code that infects applications serving as host programs for its replication; they enter via infected USB drives or the Internet and propagate by modifying other programs.</li>
<li><strong>Worms:</strong> standalone programs that spread rapidly and damage systems by deleting files, creating botnets or consuming network bandwidth.</li>
<li><strong>Trojans:</strong> programs distributed through legitimate-looking freeware that do not replicate themselves but can delete, modify or capture sensitive information and open a backdoor into the computer.</li>
<li><strong>Ransomware:</strong> encrypts data and demands payment for its release.</li>
<li><strong>Spyware:</strong> collects and reports data about the user’s Internet activity and can gain access to the microphone, location, calendar and contacts; keyloggers are a specific type of spyware.</li>
<li><strong>Adware:</strong> automatically displays unwanted adverts and is typically included with “free” downloads.</li>
<li><strong>Miners:</strong> viruses that hijack the CPU and GPU to mine cryptocurrency in the background.</li>
</ul>`
          },
          {
            q: "What is phishing, and why is it different from malware that directly infects a computer?",
            a: `<p>Phishing (password fishing) is an attempt to steal sensitive information — typically usernames, passwords, credit card numbers or bank account information — in order to use or sell it. The attacker disguises himself as a legitimate source with an attractive request and gets the victim to reveal confidential data, much as a fisherman uses bait to catch a fish. Cybercriminals typically send fake emails containing links to a phishing website, one of the most popular methods of online fraud.</p>
<p>Unlike a virus or worm, phishing does not infect a computer by itself: it attacks the user’s trust and tricks the victim into handing over data or visiting a fake site. The core of the attack is deception, not malicious code.</p>`
          },
          {
            q: "What forms of cybercrime other than malware infection are discussed in the course? Give examples and explain how they work.",
            a: `<p>Besides malware infection, the course discusses several forms of cybercrime:</p>
<ul>
<li><strong>Phishing:</strong> fake emails and websites that trick users into revealing usernames, passwords, card numbers or bank details.</li>
<li><strong>Website defacement:</strong> a form of website vandalism — changing the visual appearance of a web page for ideological, political or personal reasons. Disturbing images and offensive phrases can drive visitors away, and victims suffer financial loss, negative brand reputation, business disruption or psychological damage.</li>
<li><strong>Salami shaving:</strong> stealing small amounts of money from a large number of accounts through small purchases or small cash withdrawals over a long period, so that the theft avoids detection.</li>
<li><strong>Piggybacking:</strong> obtaining wireless access to a business’s network when it is unprotected or uses a weak password, giving unauthorized users access to the network and potentially sensitive information.</li>
</ul>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 10 · Unit 5(II), Task 11",
        name: "DDoS Attack Explained",
        items: [
          {
            q: "What is a DDoS attack, and how does it prevent legitimate users from accessing a service? How is a DDoS attack technically performed?",
            a: `<p>A DDoS attack is a <strong>Distributed Denial of Service</strong> attack. It floods the target with a constant stream of traffic (such as fraudulent requests), consuming system resources like CPU and memory as well as network bandwidth, so legitimate users cannot access the service or experience severe lag.</p>
<p>Technically, the attacker spreads malware — through infected websites or email attachments — to compromise vulnerable computers without their owners’ knowledge. The attacker then acts as a command-and-control centre, instructing those machines to attack at a scheduled date and time.</p>`
          },
          {
            q: "What is the difference between a DoS and a DDoS attack? What are the reasons for a DDoS attack?",
            a: `<p>A DoS (Denial of Service) attack originates from a single source, whereas a DDoS attack comes from multiple sources at the same time. A DoS attack is easier to handle because it comes from one source, making it easier to identify and close the single offending connection.</p>
<p>The reasons for a DDoS attack may be financial (for example, attacking a competitor), political (disagreeing with an organization’s beliefs) or simply for fun.</p>`
          }
        ]
      },
      {
        kind: "Опора",
        src: "Unit 5(II), Text D, Tasks 7–9",
        name: "Anatomy of a Virus",
        items: [
          {
            q: "What are the main components of a computer virus, and what role does each component play?",
            a: `<p>To be a virus, a program only needs a reproduction routine that enables it to infect other programs. Viruses can, however, have four main parts:</p>
<ol>
<li><strong>Misdirection routine:</strong> enables the virus to hide itself.</li>
<li><strong>Reproduction routine:</strong> allows it to copy itself to other programs.</li>
<li><strong>Trigger:</strong> causes the payload to be activated at a particular time or when a particular event takes place.</li>
<li><strong>Payload:</strong> the action the virus performs — it may be a fairly harmless joke, such as displaying a message on the screen, or very destructive, such as deleting files on the hard disk.</li>
</ol>
<p>A program that has a payload but does not have a reproduction routine is known as a Trojan.</p>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 11 · Unit 5(II), Task 6",
        name: "Malware: Difference Between Computer Viruses, Worms and Trojans",
        items: [
          {
            q: "What is the difference between a virus and a worm?",
            a: `<p>A virus attaches to host files and relies on spreading infected files and user action: it remains dormant until the infected host file is activated, and only then can it run, execute malicious code and replicate.</p>
<p>A worm is standalone software that replicates itself and spreads across networks without needing a host file or human help. Once it has entered the system, usually via a network connection, it can run, self-replicate and propagate without a triggering event, infecting inadequately protected computers and servers.</p>`
          },
          {
            q: "How do ransomware and spyware harm users in different ways?",
            a: `<ul>
<li><strong>Ransomware</strong> holds the user’s PC hostage and demands money: it locks up the computer and threatens to destroy data unless a ransom is paid to release the data/files or regain access.</li>
<li><strong>Spyware</strong> operates secretly: it gathers private information about the user’s activity, such as Internet usage, and logs keystrokes (keylogging) to steal passwords and other sensitive data.</li>
</ul>`
          },
          {
            q: "Talk about the harmful effects of salami shaving, keylogger, and Trojan.",
            a: `<ul>
<li><strong>Salami shaving:</strong> a malicious technique that steals small amounts of money from a large number of accounts — through small purchases or small cash withdrawals over a long period — in order to avoid detection.</li>
<li><strong>Keylogger:</strong> software or hardware designed to record a user’s keystrokes without knowledge or consent. It works in the background, capturing usernames, passwords and other sensitive information and silently transmitting the data to hackers, who can then gain unauthorized access to personal accounts or financial assets.</li>
<li><strong>Trojan:</strong> a harmful program that looks legitimate (often distributed through freeware such as utilities, games or antivirus programs). Unlike a virus, it does not replicate itself, but it can delete, modify or capture sensitive information and opens a backdoor entry to the computer, allowing a malicious actor unauthorized access.</li>
</ul>`
          }
        ]
      },
      {
        kind: "Опора",
        src: "Unit 6(II), Texts A–C",
        name: "The Firewall · Antivirus Software · What is encryption?",
        items: [
          {
            q: "What is a firewall, and how does it control access to a private network?",
            a: `<p>A firewall is a safety barrier between a private network and the public Internet. It prevents unauthorized access by filtering traffic — blocking unwanted traffic and allowing wanted traffic. One common method is packet filtering: incoming data is broken into small chunks, or packets, and the firewall inspects each packet using a set of filters. Based on settings determined by the user (or by the network administrator, who defines the access control list), the firewall decides whether to deny or permit access.</p>
<p>Filters can be based on IP addresses, domain names, protocols, programs, ports and keywords. For most users the default settings provide enough protection, but a user can create an exception to allow a normally blocked program to communicate through the firewall without lowering the settings for the whole firewall.</p>`
          },
          {
            q: "What is antivirus software designed to do, and how does it protect a computer from malware?",
            a: `<p>Antivirus software is designed to detect, prevent and take action to disarm or remove malicious software from a computer, such as viruses, worms and Trojan horses. It may also prevent or remove unwanted spyware and adware. It scans documents, programs and applications when they are used, and an executable file is scanned instantly when it is downloaded to check whether it is infected with malware. Every virus contains a signature — a kind of fingerprint that makes it recognizable and a potential target for antivirus software. Antivirus programs use signature-based and heuristic-based methods in combination to catch malware that may try to evade detection.</p>`
          },
          {
            q: "What is the difference between signature-based scanning and heuristic scanning?",
            a: `<ul>
<li><strong>Signature-based scanning</strong> matches signatures found in files with a database of known malware. It recognizes known threats by their fingerprint.</li>
<li><strong>Heuristic scanning</strong> uses rules and algorithms to look for commands that may indicate malicious intent. This lets the antivirus recognize new malware without an exact match in the database.</li>
</ul>
<p>Most antivirus programs use both methods in combination to catch malware that may try to evade detection.</p>`
          },
          {
            q: "What is encryption? What is the difference between symmetric and asymmetric encryption?",
            a: `<p>Encryption is a way of encoding data so that only authorized parties can understand the information. In technical terms, it converts human-readable plaintext into incomprehensible text called ciphertext; the reverse process is decryption. Encryption and decryption are performed according to a cryptographic algorithm that requires a cryptographic key — a randomized string of bits used to encrypt and/or decrypt data.</p>
<ul>
<li><strong>Symmetric encryption:</strong> all parties have the same key. The key can be used to encrypt and decrypt messages and must be kept secret, or the security is compromised.</li>
<li><strong>Asymmetric (public-key) encryption:</strong> two keys are used. The private key is kept secret; the public key is made widely available. They are mathematically related so that information encrypted with the public key can only be decrypted by the corresponding private key.</li>
</ul>`
          },
          {
            q: "What are the two methods of breaking a cypher? What is the difference between the two?",
            a: `<ul>
<li><strong>Brute force:</strong> trying random keys until the right one is found. The length of the key determines the possible number of keys and affects the plausibility of this attack; encryption strength is directly proportional to key size, but larger keys require more computing resources.</li>
<li><strong>Cryptanalysis:</strong> finding a weakness in the cipher and exploiting it. It is more likely to occur when there is a flaw in the cipher itself.</li>
</ul>`
          },
          {
            q: "Why is it safer to combine several security measures rather than rely on only one method of protection?",
            a: `<p>No single security measure is enough on its own. Antivirus programs combine signature-based and heuristic scanning to catch malware that may try to evade detection. Firewalls work best when a network-based firewall guards the entire network and host-based firewalls on individual computers and servers act as a second layer if harmful traffic gets past the first. This layered approach provides maximum protection.</p>`
          }
        ]
      },
      {
        kind: "Видео",
        src: "Video 12 · Unit 6(II), Task 7",
        name: "What is a Firewall?",
        items: [
          {
            q: "What is the difference between a host-based firewall and a network-based firewall?",
            a: `<ul>
<li><strong>Host-based firewall:</strong> a software firewall installed on a single computer that protects only that individual machine.</li>
<li><strong>Network-based firewall:</strong> combines hardware and software at the network layer between a private network and the public Internet to protect the entire network using network-wide rules.</li>
</ul>
<p>Using both together provides maximum protection: the network-based firewall guards the whole network, and if harmful traffic gets past it, the host-based firewalls on individual computers and servers act as a second layer to stop it.</p>`
          }
        ]
      }
    ]
  }
];
