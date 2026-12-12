
# Cat Shelter Shifts – Mobile Application

**Savonia University of Applied Sciences**  
**Course:** Product Design and Development  
**Year:** 2026  
**Developer:** Md Anwar Hossen

## Project Overview

Cat Shelter Shifts is a mobile application prototype designed to improve volunteer scheduling, task coordination and access to cat care information in an animal shelter.

The project addresses common scheduling challenges, including unfilled shifts, duplicate bookings, overlapping assignments, medication authorization and veterinary transportation coordination.

The application was developed using React Native, Expo and TypeScript as part of the Product Design and Development course at Savonia University of Applied Sciences.

## Project Objectives

- Simplify volunteer shift scheduling.
- Improve visibility of available and fully booked shifts.
- Prevent duplicate and overlapping bookings.
- Restrict medication tasks to authorized volunteers.
- Support veterinary transportation coordination.
- Provide accessible cat care and safety information.
- Allow volunteers to manage their personal assignments.
- Evaluate the product through structured requirements and testing.

## User Personas

The application supports five simulated user personas.

| Persona | Responsibilities and functionality |
|---|---|
| Coordinator | Reviews schedules, staffing levels and assigned volunteers. |
| Student volunteer | Books and manages shifts, including authorized medication tasks. |
| Retired volunteer | Participates in shelter activities and authorized medication tasks. |
| Volunteer driver | Handles veterinary transportation assignments. |
| New volunteer | Participates in ordinary shelter tasks without medication authorization. |

The personas demonstrate how different user needs and responsibilities influence the application design.

## Main Features

### Weekly Shift Schedule

- Displays seven scheduled shifts for the demonstration week.
- Shows shift dates, times and staffing requirements.
- Displays available, partially filled and fully booked shifts.
- Provides an overview of staffing levels.
- Supports switching between five simulated personas.

### Shift Filtering

The application provides three schedule filters:

- **All:** Displays all scheduled shifts.
- **Unfilled:** Displays shifts with remaining volunteer capacity.
- **Vet Trips:** Displays veterinary transportation assignments.

The application updates the displayed results when bookings are created or cancelled.

### Shift Details

Each shift provides relevant information, including:

- Shift date and time.
- Required activities.
- Assigned volunteers.
- Associated cats.
- Care instructions.
- Safety notes.
- Medication authorization information.
- Veterinary transportation details where applicable.

### Booking Validation

The application validates bookings before assigning a volunteer.

The validation logic prevents:

- Duplicate bookings.
- Overlapping shift assignments.
- Booking fully occupied shifts.
- Unauthorized medication assignments.
- Drivers booking ordinary shelter shifts.
- Other volunteers booking driver-reserved veterinary trips.

Appropriate feedback is displayed when a booking is rejected.

### Personal Shift Management

Volunteers can:

- View their confirmed assignments.
- Open detailed information about their bookings.
- Cancel existing bookings.
- Confirm or dismiss cancellation requests.

Shift availability is updated after successful booking and cancellation.

### Coordinator Overview

The coordinator persona provides a read-only overview of the shelter schedule, including:

- Unfilled shifts.
- Fully booked shifts.
- Total scheduled shifts.
- Assigned volunteers.
- Shift details and care information.

Direct coordinator assignment functionality is outside the scope of the current prototype.

## Application Screens

The application consists of three main screens.

| Screen | Purpose |
|---|---|
| Weekly Shifts | Browse schedules, switch personas, filter shifts and review availability. |
| Shift Details | Review tasks, care instructions, safety information and booking eligibility. |
| My Shifts | View and manage personal shift assignments. |

## Application Screenshots

### Weekly Shifts

![Weekly Shifts](assets/screenshots/weekly-shifts.jpg)

### Shift Details

![Shift Details](assets/screenshots/shift-details.jpg)

### My Shifts

![My Shifts](assets/screenshots/my-shifts.jpg)

## Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development environment and mobile testing |
| TypeScript | Application logic and type safety |
| React | Component-based user interface |
| React Native Safe Area Context | Safe screen layout |
| Node.js | Development tools and automated testing |
| Mermaid | System boundary and function analysis diagram |
| GitHub | Version control and project documentation |

## System Architecture

The application separates the user interface, booking logic, styling and automated tests.

The prototype operates locally without an external backend or database.

![System Boundary Diagram](assets/diagrams/system-boundary.png)

The system includes eight main functions:

| Function ID | Description |
|---|---|
| CS-F01 | Display weekly schedule |
| CS-F02 | Manage profile selection and overview |
| CS-F03 | Display shift details |
| CS-F04 | Validate booking requests |
| CS-F05 | Book and display personal shifts |
| CS-F06 | Cancel existing bookings |
| CS-F07 | Filter scheduled shifts |
| CS-F08 | Support navigation and presentation |

## Project Structure

```bash
cat-shelter-shifts/
├── assets/
├── src/
│   ├── model.ts
│   └── styles.ts
├── tests/
│   └── model.test.cjs
├── App.tsx
├── index.ts
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
├── LICENSE
└── README.md
```

## Installation and Running the Application

### Prerequisites

- Node.js and npm
- A compatible version of Expo Go
- Git or GitHub Codespaces

### Step 1 – Clone the repository

```bash
git clone https://github.com/MDAnwarHossen/cat-shelter-shifts.git
```

### Step 2 – Open the project directory

```bash
cd cat-shelter-shifts
```

### Step 3 – Install dependencies

```bash
npm ci
```

### Step 4 – Check TypeScript

```bash
npx tsc --noEmit
```

### Step 5 – Start the application

```bash
npx expo start
```

Scan the QR code using a compatible version of Expo Go.

### Running with GitHub Codespaces

When using GitHub Codespaces or experiencing local network connectivity problems, start Expo using tunnel mode.

```bash
npx expo start --tunnel
```

## Product Design and Development Process

The project followed a structured product design and development approach.

The design documentation includes:

1. Product ideation and problem identification.
2. User personas and usage scenarios.
3. Kano analysis and feature prioritization.
4. Function analysis and system boundary definition.
5. EARS requirements specification.
6. Creative design methods and concept selection.
7. Application implementation and interface design decisions.
8. Functional testing and product evaluation.
9. Personal reflection and comparison with a design process model.

The project documentation contains 30 functional requirements and two non-functional requirements.

Requirements are connected to application functions, design decisions and verification activities.

## Creative Design Methods

The design documentation includes brainstorming and synectics exercises to evaluate alternative scheduling and booking approaches.

Alternative concepts included:

- Displaying all shifts with booking validation.
- Hiding restricted shifts.
- Providing additional eligibility filters.
- Requiring coordinator approval.
- Introducing waiting lists.

The selected concept combines a visible schedule, booking validation and shift filtering.

This approach supports transparency while maintaining the booking restrictions required by the demonstration scenario.

## Testing and Evaluation

The application was evaluated through automated logic testing, filter testing and manual mobile application testing.

### Automated Logic Testing

The booking model was compiled and evaluated using the Node.js test runner.

```bash
npx tsc src/model.ts --target ES2020 --module commonjs --strict --skipLibCheck --outDir .test-build
```

Run the automated tests:

```bash
node --test tests/model.test.cjs
```

### Automated Test Results

| Test category | Result |
|---|---|
| Model logic tests | 12/12 passed |
| Additional filter-expression tests | 6/6 passed |

The additional filter-expression checks were performed separately during evaluation.

### Manual Application Testing

Manual testing covered the following functionality:

| Functionality | Evaluation result |
|---|---|
| Weekly schedule display | Verified |
| Shift scrolling | Verified |
| Persona switching | Verified |
| Coordinator statistics | Verified |
| Coordinator review mode | Verified |
| Shift details | Verified |
| Successful booking | Verified |
| Duplicate booking prevention | Verified |
| Overlapping booking prevention | Verified |
| Full shift rejection | Verified |
| Medication authorization | Verified |
| Unauthorized medication rejection | Verified |
| Driver booking restrictions | Verified |
| Veterinary trip restrictions | Verified |
| Personal shift management | Verified |
| Cancellation confirmation | Verified |
| Keep booking functionality | Verified |
| Successful cancellation | Verified |
| Schedule filtering | Verified |
| Empty filter results | Verified |
| Back navigation | Manually tested |
| Bottom navigation | Manually tested |
| Application session reset | Verified |
| Enlarged text accessibility | Partially verified |

Testing screenshots and detailed requirement verification are included in the accompanying project report.

## Design Improvements

The initial schedule design displayed all shifts together, requiring volunteers to manually search for relevant assignments.

The interface was improved by introducing three schedule filters:

- All
- Unfilled
- Vet Trips

The Unfilled filter was refined to include both empty and partially filled shifts.

This improvement allows volunteers to identify shifts with remaining capacity without reviewing every scheduled assignment.

The application also provides booking feedback and cancellation confirmation to improve usability and reduce accidental actions.

## Accessibility Evaluation

The application was evaluated using enlarged system text settings.

The main application screens remained readable, and the Join Shift button remained visible through vertical scrolling.

A minor limitation was identified in the header layout, where enlarged titles and date information have limited horizontal spacing.

Further testing and responsive layout improvements would be beneficial for users requiring maximum accessibility text settings.

## Application Data and Session Behaviour

The application uses hardcoded demonstration data.

Booking changes are shared between the simulated personas during the current application session.

Reloading the application restores the initial demonstration dataset.

The application does not currently use:

- An external database.
- A backend server.
- Real user authentication.
- Persistent booking storage.
- Cross-device synchronization.

All scheduling records and authorization flags are fictional demonstration data. Cat care information is based on the educational case scenario and must not be interpreted as actual veterinary or medical instructions.

## Project Limitations

The current implementation is an educational prototype rather than a production-ready shelter management system.

Its main limitations include:

- Fixed demonstration schedule.
- Simulated user personas.
- No persistent data storage.
- No real authentication or authorization service.
- No real-time communication between devices.
- Read-only coordinator functionality.
- Limited accessibility evaluation.
- Evaluation using simulated personas rather than actual shelter volunteers.

## Future Development

Potential improvements include:

- Backend and database integration.
- Persistent volunteer bookings.
- Secure user authentication.
- Real-time schedule synchronization.
- Coordinator assignment and approval functionality.
- Push notifications and shift reminders.
- Shift exchange requests.
- Waiting lists for fully booked shifts.
- Improved accessibility and responsive layouts.
- Usability testing with actual shelter volunteers.

## Learning Outcomes

This project demonstrates the application of product design and development methods to a practical mobile application.

The main learning areas include:

- User-centered product design.
- Requirements engineering.
- Kano feature prioritization.
- Function analysis.
- EARS requirements specification.
- Mobile application development.
- TypeScript booking validation.
- Automated and manual software testing.
- Accessibility evaluation.
- Iterative interface improvement.
- Technical documentation and version control.

## Developer

**Md Anwar Hossen**

Savonia University of Applied Sciences

Product Design and Development – 2026

GitHub: [MDAnwarHossen](https://github.com/MDAnwarHossen)

## License

This project is distributed under the MIT License.

See the [LICENSE](LICENSE) file for details.

---

**Cat Shelter Shifts – Product Design and Development Project | Savonia University of Applied Sciences | 2026**
