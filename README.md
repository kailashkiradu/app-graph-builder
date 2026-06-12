# App Graph Builder

A highly interactive, responsive "App Graph Builder" dashboard built using **React**, **TypeScript**, **ReactFlow**, **Zustand**, and **TanStack Query**. The UI replicates a premium, dark-themed cloud console (like AWS/Vercel) allowing you to manage and visualize service and database node configurations in real-time.

---

## 🚀 Setup & Execution Instructions

Follow these commands in the project root directory to run and compile the application:

### 1. Install Dependencies
```bash
npm install
```
*(All packages including ReactFlow, Zustand, TanStack Query, Tailwind v4, and Lucide icons will be installed.)*

### 2. Run the Development Server
```bash
npm run dev
```
*Starts a hot-reloading development server at `http://localhost:5173/`.*

### 3. Verify TypeScript Type Safety
```bash
npm run typecheck
```
*Runs `tsc --noEmit` to check the entire codebase for compiler or type check warnings.*

### 4. Run ESLint Code Quality Checks
```bash
npm run lint
```
*Executes linter checks using ESLint.*

### 5. Build for Production
```bash
npm run build
```
*Bundles the CSS, JavaScript, and assets into static files under the `dist/` directory.*

### 6. Preview the Production Build
```bash
npm run preview
```
*Launches a local static server serving the production bundle at `http://localhost:4173/` for testing.*

---

## 🛠️ Tech Stack & Key Decisions

### 1. State Management Split (Zustand vs. TanStack Query)
* **Zustand (`src/store/useAppStore.ts`):** Manages local client UI states that do not require server synchronization. This includes the currently selected application ID, the currently selected node ID, the active inspector tab, and the open/closed drawer state for smaller screens. This avoids polluting React Query's server cache with UI states.
* **TanStack Query (`src/hooks/`):** Manages server-state synchronization (caching, loading states, error states, and automatic cache invalidation). Toggling application lists automatically triggers a query refetch to load the new topology.

### 2. Persistent In-Memory Mock Database (`src/api/mockApi.ts`)
Instead of a simple stateless mock, the mock API is backed by an in-memory database representing multiple apps. Graph edits, node additions, and node deletions mutate this database, ensuring changes persist as you toggle between apps or change inspected values. Simulated `500ms` delays are added to demonstrate skeleton states.

### 3. Custom Canvas Node Design (`src/components/canvas/CustomNode.tsx`)
To align with the high-tech dashboard styling:
* We designed custom database and service nodes using ReactFlow's generic interface `Node<CustomNodeData>`.
* Nodes contain internal resource tabs (CPU, Memory, Disk, Region).
* Toggling a tab in the node displays the corresponding metrics and a synchronized gradient slider and decimal input value.
* We applied the `nodrag` class to interactive elements to prevent sliders and inputs from conflicting with ReactFlow's node drag-and-drop operations.

### 4. Synced Controls
The slider and text inputs in the inspector and nodes are fully synchronized. The CPU stores values as percentages (0-100) but displays them as decimal ratios (e.g. `0.02` for 2% and `1.00` for 100%) to match the cloud provider metrics style. Editing the text input instantly updates the slider and the canvas node.

---

## ✨ Bonus Features Implemented

1. **"Add Node" Button:** Available in the Top Bar, creating a new node at a random workspace coordinate with pre-configured CPU, memory, and provider metadata.
2. **Distinct DB vs. Service Node Styling:** Database nodes (Postgres, Redis, MongoDB) feature custom blue-accented database cylinder icons, while service nodes display purple microchip icons.
3. **AWS/GCP/Azure Branding:** Custom provider badges render in the bottom-right corner of each node based on its deployment target.
4. **Delete Keyboard Shortcut:** Selecting a node and pressing the `Backspace` or `Delete` key deletes it from both the canvas and the mock database permanently.
5. **Interactive Health Badges:** Node health can be updated dynamically between "Healthy/Success", "Degraded", and "Down/Error" directly inside the inspector.

---

## ⚠️ Known Limitations

* **Transient Session Cache:** Since the mock API stores mutations in-memory, edits will reset upon refreshing the browser tab.
* **Static Graph Connections:** Newly added nodes spawn in the workspace layout, but manual drag-and-drop edge creation (drawing connection lines) is constrained by ReactFlow default handles; adding edges programmatically via a dedicated button is a potential future addition.
