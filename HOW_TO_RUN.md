# How to Run Self-DSA

Whenever you want to run **Self-DSA** again (even after closing all tabs or restarting your PC), follow these **3 simple steps**:

---

## Step 1: Make Sure MongoDB Is Running
*(MongoDB usually starts automatically when Windows boots.)*

Open **PowerShell** and run:
```powershell
Get-Service MongoDB
```
- If Status says **`Running`**, move to Step 2.
- If Status says **`Stopped`**, open PowerShell **as Administrator** and run:
  ```powershell
  Start-Service MongoDB
  ```

---

## Step 2: Start the Backend Server (Terminal 1)
Open **PowerShell** and run:
```powershell
cd c:\Users\chara\Downloads\Self-DSA
npm run dev:server
```
Keep this window open. You should see:
```text
MongoDB connected successfully.
Self-DSA API running on http://localhost:5000
```

---

## Step 3: Start the Frontend Website (Terminal 2)
Open a **second** PowerShell window and run:
```powershell
cd c:\Users\chara\Downloads\Self-DSA
npm run dev:client
```
Keep this window open too, then open your browser and go to:

**http://localhost:5173**

---

## How to Stop
Press **`Ctrl + C`** in both PowerShell windows.
All your solved questions, personal code, notes, streaks, and daily progress remain safely saved in MongoDB (`mongodb://127.0.0.1:27017/self-dsa`).

---

## Optional Commands
- **Manually seed / check questions:** `npm run seed`
- **Refresh reference solutions (keeps your notes, code & progress):** `npm --prefix server run seed -- --update`
- **Production build:** `npm run build`
