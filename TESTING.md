Connectivity troubleshooting

If your Flutter app cannot reach the backend (timeout / net::ERR_CONNECTION_TIMED_OUT), follow these steps:

1. Ensure the backend server is running:

```powershell
cd backend
npm run dev
```

You should see `Server running on port 4000` and `Connected to MongoDB` in the console.

2. Test from the same machine using curl:

```powershell
curl http://localhost:4000/api/ping
```

Expected: { "ok": true, "time": "..." }

3. If you're running Flutter Web, open http://localhost:4000/api/ping in your browser and ensure it responds.

4. If you're running the Android emulator, use `http://10.0.2.2:4000/api/ping` in the emulator browser or in the Flutter app.

5. If using a real device, find your machine IP on the LAN and use `http://<your-ip>:4000/api/ping` (make sure firewall allows it).

6. Check Windows firewall settings — allow `node.exe` or the port 4000 if needed.

7. If MongoDB connection fails, the backend will still run but auth endpoints may fail. Check backend logs for Mongo errors.
