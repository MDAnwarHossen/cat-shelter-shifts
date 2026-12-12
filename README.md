# Cat Shelter Shifts — starter implementation

Educational scaffold for the Savonia Product Design and Development assignment. Review, adapt and explain the code yourself before submitting. All scheduling records and training flags are fictional examples; the Miro and Pätkä notes come from the case. No actual medical instructions or personal records are included.

## Setup

Create a fresh Expo project:

```bash
npx create-expo-app@latest cat-shelter-shifts --template blank-typescript
cd cat-shelter-shifts
npx expo install react-native-safe-area-context
```

Copy `App.tsx`, `src/` and `tests/` from this archive into the generated project root, replacing its existing App.tsx. Do not replace the generated package.json or index.ts.

```bash
npx tsc --noEmit
npx expo start
```

Scan the QR code with a compatible Expo Go version. If there is a SDK mismatch, consult https://docs.expo.dev/get-started/create-a-project/ and https://expo.dev/go. Use the same Wi-Fi network or try `npx expo start --tunnel` for connectivity issues.

## Run the logic tests

```bash
npx tsc src/model.ts --target ES2020 --module commonjs --strict --skipLibCheck --outDir .test-build
node --test tests/model.test.cjs
```

Add `.test-build/` to `.gitignore` before committing.

## Demo walkthroughs

- Coordinator: switch persona in Weekly Shifts; inspect the overview and assigned volunteers.
- Student: book Wednesday evening feeding, open the overlapping medication shift and verify rejection. Cancel the evening shift and check capacity.
- Retired volunteer: open My Shifts, inspect Tuesday morning, test enlarged system text.
- Driver: book Thursday vet trip and inspect cat, departure, fictional clinic address and carrier.
- New volunteer: attempt Wednesday medication before any other Wednesday booking; verify authorization rejection. Then book an ordinary shift.
- Full shift: use New volunteer to attempt Friday evening feeding; it starts full.
- Duplicate: use Student to attempt Friday evening feeding; the student is already assigned.

## Boundaries

The coordinator is a read-only review persona; direct assignments are not implemented. The driver only books vet trips, and the demonstration trip is reserved for that persona. Student and retired volunteer are marked medication-authorized for demonstration only. State is shared between simulated personas on one running app and resets on restart. There is no backend, real account or cross-device scheduling. The demonstration week is fixed, not a live schedule. The full Expo interface has not been tested on a device by the assistant; the model logic was compiled and 12 automated logic tests passed in the authoring environment. Device tests, screenshots, your own modifications and reflection remain your responsibility.
# cat-shelter-shifts
