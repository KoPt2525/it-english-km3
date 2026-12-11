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
            a: `<p>A computer is an electronic device that accepts data, processes it according to instructions, and produces useful information. The four main stages of data processing are:</p>
<ul>
<li><strong>Input:</strong> Entering raw data into the computer using input devices like a keyboard or mouse.</li>
<li><strong>Processing:</strong> Transforming raw data into meaningful information inside the CPU.</li>
<li><strong>Output:</strong> Displaying or presenting the processed results to the user via a monitor or printer.</li>
<li><strong>Storage:</strong> Saving data and results permanently for future use on a hard drive or SSD.</li>
</ul>`
          },
          {
            q: "What are the main components of computer hardware, and what general functions do they perform?",
            a: `<p>Computer hardware consists of physical components divided into four main categories:</p>
<ul>
<li><strong>Input devices</strong> allow users to enter data and commands (e.g., keyboard, mouse).</li>
<li><strong>The System Unit</strong> (CPU and memory) processes the data and temporarily holds active instructions.</li>
<li><strong>Output devices</strong> show the results of processing in a human-readable form (e.g., monitor, speakers).</li>
<li><strong>Storage devices</strong> keep data, programs, and files permanently (e.g., HDD, SSD, USB flash drives).</li>
</ul>`
          },
          {
            q: "What are peripherals, and how can peripheral devices be classified according to their functions?",
            a: `<p>Peripherals are external hardware devices connected to the computer’s system unit to expand its capabilities. According to their functions, they are classified into three groups:</p>
<ul>
<li><strong>Input peripherals:</strong> Send data to the computer (scanners, microphones, webcams).</li>
<li><strong>Output peripherals:</strong> Receive data from the computer (printers, monitors, headphones).</li>
<li><strong>Storage peripherals:</strong> Store external data (external hard drives, memory cards).</li>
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
<li><strong>Advantages:</strong> Desktops offer higher performance and processing power for the same price, better cooling systems, larger screens, and they are much easier and cheaper to upgrade or repair.</li>
<li><strong>Disadvantages:</strong> They are not portable, take up a lot of desk space, require a constant power supply, and need separate peripherals like a monitor and keyboard.</li>
</ul>`
          },
          {
            q: "Why are laptops and tablets more portable than desktop computers, and what limitations come with this portability?",
            a: `<p>Laptops and tablets are portable because they are lightweight, compact, have built-in rechargeable batteries, and integrate the screen and input controls into a single unit. However, this portability brings limitations: they are harder or impossible to upgrade, more expensive for the same performance, prone to overheating, and have smaller screens and shorter battery lifespans.</p>`
          },
          {
            q: "What are servers used for, and how do they make sharing and accessing information more efficient?",
            a: `<p>Servers are powerful computers designed to store, manage, and provide data, resources, or services to other computers (clients) over a network. They make sharing efficient by centralizing files, websites, and databases in one place, allowing multiple users to access the same up-to-date information simultaneously from anywhere.</p>`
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
            a: `<p>The Central Processing Unit (CPU) is the “brain” of the computer and has three main parts:</p>
<ul>
<li><strong>Control Unit (CU):</strong> Directs the flow of data, fetches instructions from memory, and tells other components how to execute them.</li>
<li><strong>Arithmetic Logic Unit (ALU):</strong> Performs all mathematical calculations (addition, subtraction) and logical comparisons (greater than, equal to).</li>
<li><strong>Registers:</strong> Tiny, ultra-fast memory cells inside the CPU that temporarily hold data and instructions currently being processed.</li>
</ul>`
          },
          {
            q: "What is the system clock, and how does clock speed affect the operation of the CPU?",
            a: `<p>The system clock is an electronic circuit that generates regular electrical pulses to synchronize all internal operations of the computer. Clock speed, measured in gigahertz (GHz), determines how many cycles or instructions the CPU can execute per second. Generally, a higher clock speed means faster data processing.</p>`
          },
          {
            q: "What is the motherboard, and how does it connect the main components of a computer? What are expansion slots?",
            a: `<p>The motherboard is the main printed circuit board inside a computer that holds and connects the CPU, RAM, storage drives, and other components. It connects them via electrical pathways called buses, which transfer power and data. Expansion slots are sockets on the motherboard that allow users to add extra hardware cards, such as a graphics card (GPU), sound card, or network card.</p>`
          },
          {
            q: "What is the difference between RAM and ROM?",
            a: `<ul>
<li><strong>RAM (Random Access Memory)</strong> is volatile temporary memory. It stores data and programs currently in use, allows both reading and writing, and loses all its contents when the power is turned off.</li>
<li><strong>ROM (Read-Only Memory)</strong> is non-volatile permanent memory. It stores essential startup instructions (like firmware/BIOS), can generally only be read, and keeps its data even when the computer is switched off.</li>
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
            a: `<p>The main elements are the CPU, RAM (main memory), storage (HDD/SSD), and Input/Output (I/O) devices, all connected by the motherboard. When you launch a program, it is loaded from permanent storage into fast RAM. The CPU then fetches instructions from RAM, processes the data, and sends the final result to output devices like the screen.</p>`
          },
          {
            q: "What is BIOS, and what role does it play when a computer starts working?",
            a: `<p>BIOS (Basic Input/Output System) is firmware stored on a ROM chip on the motherboard. When you turn on the computer, BIOS runs a hardware check called POST (Power-On Self-Test) to ensure all components work properly, and then locates and loads the operating system from the storage drive into RAM.</p>`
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
            a: `<p>System software manages and controls computer hardware so that the system can function, running in the background. Application software helps end-users perform specific practical tasks.</p>
<ul>
<li><strong>Examples of system software:</strong> Operating systems (Windows, macOS, Linux), device drivers, and disk utilities.</li>
<li><strong>Examples of application software:</strong> Word processors, web browsers, spreadsheets, and media players.</li>
</ul>`
          },
          {
            q: "What functions does system software perform in a computer system?",
            a: `<p>System software allocates hardware resources (CPU time, memory), manages files and storage devices, provides a user interface, controls peripheral hardware through drivers, and creates a stable platform for application software to run on.</p>`
          },
          {
            q: "What is an operating system, and why is it essential for application programs to run?",
            a: `<p>An operating system (OS) is the core system software that manages all hardware and software resources of a computer. It is essential for applications because it acts as an intermediary: programs don’t have to communicate directly with complex hardware; instead, they use the OS to access memory, display graphics, or save files.</p>`
          },
          {
            q: "What types of application software are described in the course, and what kinds of tasks are they designed for?",
            a: `<ul>
<li><strong>Word processors</strong> (e.g., MS Word) for creating and editing text documents.</li>
<li><strong>Spreadsheets</strong> (e.g., Excel) for calculations, financial analysis, and data tables.</li>
<li><strong>Database software</strong> (e.g., Access) for organizing and searching large amounts of structured records.</li>
<li><strong>Presentation software</strong> (e.g., PowerPoint) for creating slideshows.</li>
<li><strong>Graphics and multimedia software</strong> for editing images, audio, and video.</li>
<li><strong>Web browsers and communication tools</strong> for accessing the Internet and sending emails.</li>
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
            a: `<p>Besides the OS, system software includes:</p>
<ul>
<li><strong>Device drivers:</strong> Translate OS commands into signals that specific hardware (like printers or graphics cards) can understand.</li>
<li><strong>Utility programs:</strong> Maintain and optimize the computer, such as antivirus software, disk cleaners, and backup tools.</li>
<li><strong>Firmware:</strong> Built-in low-level software stored on hardware chips (like BIOS) that initializes devices.</li>
</ul>`
          },
          {
            q: "Why is system software often written in low-level languages, and how is this related to its interaction with hardware?",
            a: `<p>System software is written in low-level languages (like C or Assembly) because these languages provide direct access to memory addresses and hardware registers. They compile into very fast, compact machine code with minimal overhead, which is critical when controlling hardware in real time.</p>`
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
            a: `<p>The main functions of an OS are:</p>
<ol>
<li>Providing a user interface (GUI or CLI).</li>
<li>Managing processes and multitasking.</li>
<li>Managing RAM allocation.</li>
<li>Managing files and directories on storage drives.</li>
<li>Controlling input/output and peripheral devices.</li>
<li>Ensuring system security and user access control.</li>
</ol>`
          },
          {
            q: "What is multitasking? What two types of multitasking are mentioned in the text? What is the difference between the two?",
            a: `<p>Multitasking is the ability of an OS to run multiple programs seemingly at the same time by rapidly switching the CPU between them. The two types are:</p>
<ul>
<li><strong>Preemptive multitasking:</strong> The OS controls CPU time and forcibly switches between tasks, so one frozen program cannot crash the whole system.</li>
<li><strong>Cooperative multitasking:</strong> Each running program must voluntarily give up control of the CPU to let other programs run; if one program hangs, the entire system can freeze.</li>
</ul>`
          },
          {
            q: "What are the differences between a command-line interface and a graphical user interface?",
            a: `<ul>
<li><strong>Command-Line Interface (CLI):</strong> Users interact with the computer by typing text commands. It uses very few system resources and is fast for experts, but hard for beginners to memorize.</li>
<li><strong>Graphical User Interface (GUI):</strong> Users interact visually using windows, icons, menus, and a pointer (mouse). It is intuitive and beginner-friendly, though it requires more RAM and processing power.</li>
</ul>`
          },
          {
            q: "What are the main advantages of open-source software for users and developers?",
            a: `<ul>
<li><strong>For users:</strong> It is usually free of charge, avoids vendor lock-in, offers better privacy/security because the code is transparent, and is supported by active communities.</li>
<li><strong>For developers:</strong> Anyone can inspect, modify, and improve the source code, learn from existing projects, fix bugs faster, and customize software for specific needs.</li>
</ul>`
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
<li><strong>Memory manager:</strong> Tracks which parts of RAM are in use, allocates memory space to active programs, ensures programs do not overwrite each other’s data, and frees memory when programs close.</li>
<li><strong>Process manager:</strong> Decides which process gets CPU time, schedules tasks, handles multitasking, and allows processes to communicate or terminate cleanly.</li>
</ul>`
          },
          {
            q: "What functions do the device manager and file manager perform in an operating system?",
            a: `<ul>
<li><strong>Device manager:</strong> Monitors all connected hardware, uses device drivers to communicate with peripherals, and manages queues when multiple programs want to use the same device (like a printer).</li>
<li><strong>File manager:</strong> Organizes data into files and folders, keeps track of where files are physically stored on the disk, and controls user permissions (read, write, delete).</li>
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
            a: `<p>Different levels exist to balance hardware efficiency with human readability.</p>
<ul>
<li><strong>Low-level languages</strong> (machine code, Assembly) are close to hardware instructions. They execute extremely fast and give full control over memory, but are hard for humans to write and tied to a specific CPU architecture.</li>
<li><strong>High-level languages</strong> (Python, Java, C#) look similar to English and math. They are much easier to read, write, and debug, and are portable across different computers, though they must be translated into machine code before execution.</li>
</ul>`
          },
          {
            q: "What is the difference between a compiler, an interpreter, and an assembler?",
            a: `<ul>
<li><strong>Compiler:</strong> Translates the entire high-level program into machine code at once before running it, creating an executable file (fast execution).</li>
<li><strong>Interpreter:</strong> Translates and executes high-level code line by line on the fly without creating a separate executable file (easier debugging, slower execution).</li>
<li><strong>Assembler:</strong> Translates low-level Assembly language instructions directly into binary machine code.</li>
</ul>`
          },
          {
            q: "What are the three main principles behind OOP? Talk about each of them.",
            a: `<p>Object-Oriented Programming (OOP) organizes code around “objects” that combine data and behavior. Its three main principles are:</p>
<ul>
<li><strong>Encapsulation:</strong> Bundling data (attributes) and methods that operate on that data inside a single class, while hiding internal details from outside interference.</li>
<li><strong>Inheritance:</strong> Allowing a new class (child) to reuse and extend properties and methods from an existing class (parent), reducing code duplication.</li>
<li><strong>Polymorphism:</strong> Allowing different classes to respond to the same method name or interface in their own specific way.</li>
</ul>`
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
            a: `<p>Java is platform-independent (“write once, run anywhere” thanks to the Java Virtual Machine), highly reliable, scalable, and widely used in large enterprise systems, backend servers, and Android app development.</p>`
          },
          {
            q: "What features actually make Python so popular?",
            a: `<p>Python has a very simple, clean, English-like syntax that makes it easy for beginners to learn. It is versatile, boosts developer productivity, and has a massive ecosystem of libraries for artificial intelligence, data science, automation, and web development.</p>`
          },
          {
            q: "Why is JavaScript so important?",
            a: `<p>JavaScript is the core language of the web—it runs natively in every web browser to make websites interactive and dynamic. Moreover, with technologies like Node.js, it can also be used for backend server development, making full-stack web development possible with one language.</p>`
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
            a: `<p>Network topology is the physical or logical layout of how devices (nodes) and cables are connected in a network.</p>
<ul>
<li><strong>Bus:</strong> All devices connect to a single central cable (backbone). Cheap, but if the main cable breaks, the whole network fails.</li>
<li><strong>Star:</strong> All devices connect to a central hub or switch. Easy to manage, and one broken cable only affects one device.</li>
<li><strong>Ring:</strong> Devices are connected in a closed loop, and data travels in one (or both) directions around the ring.</li>
<li><strong>Mesh:</strong> Every device is connected to many or all other devices, creating multiple paths for data.</li>
<li><strong>Other topologies:</strong> Tree (hierarchical) topology and Hybrid topology.</li>
</ul>`
          },
          {
            q: "What are the main advantages and disadvantages of wired and wireless networks?",
            a: `<ul>
<li><strong>Wired networks</strong> — <em>Advantages:</em> Faster speeds, lower latency, higher reliability, and better security. <em>Disadvantages:</em> Limited mobility, messy cables, and higher installation costs.</li>
<li><strong>Wireless networks (Wi-Fi)</strong> — <em>Advantages:</em> High mobility, easy connection for many devices, no cables needed. <em>Disadvantages:</em> Slower speeds, interference from walls or electronics, and higher vulnerability to unauthorized access.</li>
</ul>`
          },
          {
            q: "What is the difference between a hub and a switch in the way they handle network traffic? What does a router do, and how is its function different from that of a switch?",
            a: `<ul>
<li><strong>Hub vs. Switch:</strong> A hub is a basic device that broadcasts incoming data packets to every connected port, causing collisions and wasted bandwidth. A switch is smarter: it reads MAC addresses and sends data only to the specific destination device.</li>
<li><strong>Router vs. Switch:</strong> A switch connects devices within a single local network (LAN), whereas a router connects different networks together (such as your home LAN and the Internet) and routes packets between them using IP addresses.</li>
</ul>`
          },
          {
            q: "How can the choice of network architecture and topology affect network reliability and performance?",
            a: `<p>Topology directly impacts fault tolerance and speed. For example, a bus topology has a single point of failure and slows down under heavy traffic due to collisions. In contrast, a star topology with a modern switch isolates cable faults and provides dedicated bandwidth to each device, while a mesh topology maximizes reliability by rerouting traffic if a link fails.</p>`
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
            a: `<p>Mesh topology is highly reliable because multiple redundant connections exist between nodes—if one cable or node fails, data automatically takes an alternative path. Its main disadvantage is that it is very expensive and complex to install and maintain due to the huge amount of cabling and ports required.</p>`
          },
          {
            q: "What is the role of the central device in a star topology, and what happens if this device fails?",
            a: `<p>The central device (usually a switch or hub) manages and directs all communication between the connected computers. However, it is a single point of failure: if the central switch fails, the entire network goes down and no devices can communicate with each other.</p>`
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
            a: `<p>Fiber-optic cables transmit data as pulses of light through glass or plastic fibers rather than electrical signals through metal. Light travels much faster, suffers far less signal loss (attenuation) over long distances, and is completely immune to electromagnetic interference.</p>`
          },
          {
            q: "What wired Internet access technologies do you know? Talk about each of them.",
            a: `<ul>
<li><strong>Dial-up:</strong> Uses standard telephone lines and an analog modem; very slow and blocks voice calls.</li>
<li><strong>DSL (Digital Subscriber Line):</strong> Uses existing copper phone lines at higher frequencies, allowing simultaneous internet and phone calls.</li>
<li><strong>Cable Internet:</strong> Uses coaxial cables originally installed for cable TV, offering faster speeds than DSL.</li>
<li><strong>Fiber-optic (FTTH):</strong> Uses glass fibers to deliver ultra-high-speed, low-latency broadband directly to homes and offices.</li>
</ul>`
          },
          {
            q: "What are the differences between dial-up and DSL technologies?",
            a: `<p>Dial-up uses voice-band frequencies, meaning you cannot use the phone and the Internet at the same time, and speeds are limited to about 56 Kbps. DSL uses higher frequencies on the same copper telephone wire, keeping the connection “always on,” allowing simultaneous phone calls, and delivering speeds many times faster.</p>`
          },
          {
            q: "How do Wi-Fi, cellular, and satellite Internet connections differ from one another?",
            a: `<ul>
<li><strong>Wi-Fi:</strong> Short-range wireless networking (tens of meters) used inside homes, offices, or hotspots via a local router.</li>
<li><strong>Cellular (4G/5G):</strong> Uses mobile phone towers to provide wide-area mobile Internet across cities and highways.</li>
<li><strong>Satellite:</strong> Beams data via radio waves to satellites orbiting Earth; available almost anywhere on the planet (including rural areas or oceans), but usually has higher latency and weather sensitivity.</li>
</ul>`
          },
          {
            q: "What are the layers of the TCP/IP model, and what does each layer do?",
            a: `<p>The 4-layer TCP/IP model consists of:</p>
<ol>
<li><strong>Application Layer:</strong> Provides network services directly to user apps (HTTP, DNS, SMTP).</li>
<li><strong>Transport Layer:</strong> Ensures end-to-end communication, breaking data into segments and managing reliability or speed (TCP, UDP).</li>
<li><strong>Internet Layer:</strong> Handles logical addressing (IP addresses) and routes packets across different networks (IP).</li>
<li><strong>Network Access (Link) Layer:</strong> Manages physical data transmission over cables or Wi-Fi using hardware MAC addresses.</li>
</ol>`
          },
          {
            q: "What is the difference between TCP and UDP, and when might each of them be preferable?",
            a: `<ul>
<li><strong>TCP (Transmission Control Protocol)</strong> is connection-oriented and reliable: it checks for errors, guarantees packet delivery, and puts packets in the right order. It is preferable for web browsing, emails, and file downloads where accuracy is essential.</li>
<li><strong>UDP (User Datagram Protocol)</strong> is connectionless and fast: it sends packets without checking if they arrived. It is preferable for live video streaming, online gaming, and voice calls where low latency matters more than losing a few frames.</li>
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
<li><strong>ADSL (Asymmetric DSL):</strong> Download speed is much faster than upload speed, ideal for regular home users who mostly download content.</li>
<li><strong>SDSL (Symmetric DSL):</strong> Download and upload speeds are equal, designed for businesses that host servers or send large files.</li>
<li><strong>VDSL (Very-high-bit-rate DSL):</strong> A much faster version of DSL over short copper distances (often paired with fiber-to-the-cabinet), supporting HD streaming and fast uploads.</li>
</ul>`
          },
          {
            q: "Why is fiber-optic technology used for the backbone of the Internet, and what advantage does it have over copper cables?",
            a: `<p>The Internet backbone carries massive volumes of global data between continents and major cities. Fiber-optic cables are used because they provide enormous bandwidth, transmit light signals across huge distances without degradation, and are unaffected by electromagnetic noise or weather interference unlike copper cables.</p>`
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
            a: `<p>DNS (Domain Name System) acts as the phonebook of the Internet. Humans remember easy domain names (like google.com), while computers communicate using numerical IP addresses. When you type a web address, DNS servers translate that domain name into the corresponding IP address so your browser can connect to the right server.</p>`
          },
          {
            q: "What makes data transfer over the Internet efficient, and how can packets reach their destination even if one route is congested?",
            a: `<p>Data is broken down into small chunks called packets using packet switching. Each packet carries the destination IP address and can travel independently. Routers constantly monitor network traffic; if one path is congested or broken, routers dynamically redirect packets along faster alternative routes, and the receiving computer reassembles them in the correct order.</p>`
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
            a: `<p>The Internet is the massive global physical network of interconnected computers, cables, routers, and servers (the infrastructure). The World Wide Web (WWW) is just one service running on top of the Internet—a collection of interlinked web pages and multimedia documents accessed via web browsers using HTTP/HTTPS.</p>`
          },
          {
            q: "What are crawling, indexing, and ranking, and how are these three processes connected?",
            a: `<ol>
<li><strong>Crawling:</strong> Automated bots (spiders) scan the web and follow links to discover new and updated web pages.</li>
<li><strong>Indexing:</strong> The search engine analyzes the content, keywords, and structure of crawled pages and stores them in a giant searchable database (the index).</li>
<li><strong>Ranking:</strong> When a user enters a query, algorithms sort through the index and display the most relevant and authoritative pages at the top.</li>
</ol>`
          },
          {
            q: "How does a meta-search engine work, and how is it different from an ordinary search engine?",
            a: `<p>An ordinary search engine (like Google) uses its own crawlers to build and search its own database. A meta-search engine (like DuckDuckGo in some modes or Dogpile) does not maintain its own web index; instead, it sends a user’s query to several standard search engines simultaneously, combines their top results, removes duplicates, and presents a unified list.</p>`
          },
          {
            q: "Why can two search engines return different results for the same query?",
            a: `<p>Different search engines crawl different parts of the web at different times, use proprietary ranking algorithms that weigh factors differently (keywords, backlinks, freshness), and personalize results based on the user’s location, search history, and device.</p>`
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
            a: `<p>Search engines look at keyword presence and placement (titles, headings, body text), the number and quality of incoming links from other reputable websites, page freshness, mobile-friendliness, loading speed, and user engagement metrics.</p>`
          },
          {
            q: "Why do search engines constantly update their ranking algorithms?",
            a: `<p>They update algorithms to improve search accuracy, understand natural human language better, adapt to new web technologies, and combat spam or dishonest SEO tricks (like keyword stuffing) that try to manipulate search rankings.</p>`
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
            a: `<p>Malware (malicious software) is any program intentionally designed to damage, disrupt, or gain unauthorized access to a computer system. The main types include viruses, worms, Trojans, spyware, adware, and ransomware.</p>`
          },
          {
            q: "What is phishing, and why is it different from malware that directly infects a computer?",
            a: `<p>Phishing is a social engineering attack where cybercriminals send fake emails or messages pretending to be trusted institutions (like banks) to trick victims into revealing passwords or credit card numbers on fake websites. Unlike malware, phishing targets human psychology and trust rather than exploiting technical software vulnerabilities or installing code on the machine.</p>`
          },
          {
            q: "What forms of cybercrime other than malware infection are discussed in the course? Give examples and explain how they work.",
            a: `<ul>
<li><strong>Phishing &amp; Identity Theft:</strong> Stealing personal credentials to impersonate victims and steal money.</li>
<li><strong>Cyberstalking / Online harassment:</strong> Using the Internet to threaten or harass individuals.</li>
<li><strong>Piracy / Copyright infringement:</strong> Illegally copying and distributing software, movies, or music.</li>
<li><strong>Financial fraud &amp; Hacking:</strong> Breaking into corporate databases to steal customer data or manipulate transactions.</li>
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
            a: `<p>A DDoS (Distributed Denial-of-Service) attack floods a target website or server with massive amounts of fake traffic, exhausting its bandwidth, CPU, or memory so legitimate users cannot load the site. Technically, attackers first infect thousands of computers or IoT devices with malware to create a botnet, and then command all those “zombie” devices to send requests to the victim’s server simultaneously.</p>`
          },
          {
            q: "What is the difference between a DoS and a DDoS attack? What are the reasons for a DDoS attack?",
            a: `<p>A DoS attack comes from a single computer or IP address (which is easy to block), whereas a DDoS attack comes from thousands of distributed devices worldwide simultaneously (making it very hard to filter). Common reasons include extortion/ransom demands, eliminating business competitors, political activism (hacktivism), or distracting security teams during a data breach.</p>`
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
            a: `<p>A typical computer virus has four functional parts:</p>
<ol>
<li><strong>Misdirection routine:</strong> Hides the virus inside a legitimate host file and disguises its presence from the user and antivirus software.</li>
<li><strong>Reproduction routine:</strong> Copies the virus code and attaches it to other executable files or disks so it can spread.</li>
<li><strong>Trigger:</strong> Monitors system conditions (like a specific date, keystroke, or number of runs) to decide when to activate.</li>
<li><strong>Payload:</strong> Executes the actual malicious action, such as deleting files, displaying messages, or corrupting data.</li>
</ol>`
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
            a: `<p>A virus attaches itself to a legitimate host file or program and requires human action (like opening the file or running the program) to spread. A worm is a standalone program that exploits network vulnerabilities to self-replicate and spread automatically across networks without any user interaction.</p>`
          },
          {
            q: "How do ransomware and spyware harm users in different ways?",
            a: `<ul>
<li><strong>Ransomware</strong> openly locks the user’s screen or encrypts all personal files, demanding a ransom payment (usually in cryptocurrency) to restore access.</li>
<li><strong>Spyware</strong> operates silently in the background without the user’s knowledge, secretly collecting browsing habits, personal data, and passwords to send to third parties.</li>
</ul>`
          },
          {
            q: "Talk about the harmful effects of salami shaving, keylogger, and Trojan.",
            a: `<ul>
<li><strong>Salami shaving:</strong> A type of financial fraud where an insider or program steals tiny, unnoticeable fractions of cents from thousands of bank accounts or transactions, accumulating a large sum over time.</li>
<li><strong>Keylogger:</strong> Malware or hardware that records every keystroke typed on a keyboard, allowing attackers to capture usernames, passwords, and private messages.</li>
<li><strong>Trojan (Trojan Horse):</strong> Malware disguised as useful, legitimate software (like a free game or crack); once installed by the user, it opens a backdoor for hackers or steals data.</li>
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
            a: `<p>A firewall is a hardware or software security barrier that sits between a private internal network and the untrusted public Internet. It inspects all incoming and outgoing data packets and blocks or allows them based on predefined security rules (such as IP addresses, ports, and protocols).</p>`
          },
          {
            q: "What is antivirus software designed to do, and how does it protect a computer from malware?",
            a: `<p>Antivirus software is designed to prevent, detect, and remove malicious software. It monitors files and downloads in real time, scans storage drives, blocks suspicious behaviors, and isolates (quarantines) or deletes infected files before they can harm the system.</p>`
          },
          {
            q: "What is the difference between signature-based scanning and heuristic scanning?",
            a: `<ul>
<li><strong>Signature-based scanning</strong> compares files against a database of known malware digital fingerprints (signatures). It is very accurate for known threats, but cannot detect brand-new viruses.</li>
<li><strong>Heuristic scanning</strong> analyzes program code and behavior for suspicious patterns or commands typical of malware, allowing it to catch new, unknown threats (zero-day attacks), though it can occasionally produce false alarms.</li>
</ul>`
          },
          {
            q: "What is encryption? What is the difference between symmetric and asymmetric encryption?",
            a: `<p>Encryption is the process of scrambling readable data (plaintext) into unreadable code (ciphertext) using an algorithm and a key so unauthorized people cannot read it.</p>
<ul>
<li><strong>Symmetric encryption</strong> uses the same single secret key to both encrypt and decrypt the data (very fast, but sharing the key safely is risky).</li>
<li><strong>Asymmetric encryption</strong> uses a pair of keys: a public key (shared openly to encrypt data) and a private key (kept secret by the owner to decrypt it).</li>
</ul>`
          },
          {
            q: "What are the two methods of breaking a cypher? What is the difference between the two?",
            a: `<ul>
<li><strong>Brute-force attack:</strong> Systematically trying every possible key or password combination until the right one is found (relies on raw computing power).</li>
<li><strong>Cryptanalysis:</strong> Using mathematical analysis and statistical patterns to find weaknesses in the encryption algorithm itself and deduce the key without testing every combination.</li>
</ul>`
          },
          {
            q: "Why is it safer to combine several security measures rather than rely on only one method of protection?",
            a: `<p>No single security tool is 100% foolproof. Combining multiple layers (“defense in depth”)—such as a firewall, antivirus, encryption, strong passwords, and user awareness—ensures that if an attacker bypasses one barrier (e.g., a phishing email gets past the firewall), the next layer (e.g., two-factor authentication or antivirus) stops the attack.</p>`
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
<li><strong>Host-based firewall:</strong> Software installed directly on an individual computer or device (like Windows Defender Firewall) that protects only that specific machine and controls which local apps can access the network.</li>
<li><strong>Network-based firewall:</strong> A dedicated hardware appliance or router feature placed at the perimeter of a network that filters traffic for all computers and devices inside that entire local network simultaneously.</li>
</ul>`
          }
        ]
      }
    ]
  }
];
