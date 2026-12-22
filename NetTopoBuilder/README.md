# NetTopo Builder

NetTopo Builder is an Electron desktop network-diagram editor. Build a topology manually or expand it from pasted LLDP neighbor output. Projects are stored as portable `.ntopo` JSON files.

## Requirements
- Windows 10/11 x64
- Node.js 20 LTS or newer (includes npm)

## Install and run
Open PowerShell in `D:\Projects\NetTopoBuilder`:

```powershell
npm install
npm run dev
```

Vite serves the React UI and Electron opens the desktop window. For browser-only UI development, run `npm run dev` and open `http://localhost:5173` (file open/save uses browser download/upload fallback).

## Build Windows installer

```powershell
npm run dist:win
```

The NSIS installer is generated under `release\NetTopo Builder Setup 1.0.0.exe` (exact filename may include version/architecture).

## Tests

```powershell
npm test
```

## Use the app
1. Add a device from the left Device Library or drag it onto the canvas.
2. Select a device and choose **Paste LLDP Neighbors**.
3. Paste `show lldp neighbors detail` output (or the equivalent vendor output), click **Parse neighbors**, review/edit rows, and click **Apply**.
4. Existing devices are reused by hostname; newly discovered neighbors are added and connected with port labels.
5. Select a device to edit hostname, type, management IP, model/description, and stored running configuration.
6. Drag from a device handle to another device handle to create a manual link. Port labels are requested during connection.
7. Use Auto-Layout, Fit View, search, context menus, and keyboard shortcuts to manage the diagram.
8. Save as `.ntopo`; the latest session is autosaved locally in the app. Export from the toolbar to PDF, PNG, SVG, VSDX, Draw.io, or CSV.

## Keyboard shortcuts
- `Ctrl+S`: Save
- `Ctrl+Z`: Undo
- `Ctrl+Y`: Redo
- `Delete`: Delete selected device
- `?`: Keyboard shortcut help
- Right-click: Context menu

## Supported parser modules
Vendor detection and separate parser modules are provided for Cisco IOS/IOS-XE/NX-OS, Aruba/HPE, Juniper, Arista, FortiGate, Palo Alto, plus a generic regex fallback. Sample output is in `src/samples` and parser tests are in `tests/parsers`.

## Notes
- LLDP output formats differ by platform and software release. The parser uses common detail-field patterns and a generic fallback; review the preview before applying discovered neighbors.
- The VSDX exporter packages an OpenXML/Visio-named ZIP with document/page metadata. For broad diagram interchange, the Draw.io export is the more portable route and can be imported into diagrams.net and converted to Visio.
- The current UI implements core device editing, LLDP expansion, project persistence, layout, basic export, and config storage. Some advanced diagramming features (group/area objects, rich icon upload, per-edge styling controls, and Excel workbook output) are not yet implemented.
