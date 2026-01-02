# QR Code Library Installation

To enable automatic QR code reading, you need to install the `jsqr` library:

```bash
cd frontend
npm install jsqr
```

Then update the VerifyTicket.jsx file to import and use jsQR:

```javascript
import jsQR from 'jsqr';
```

And in the handleQrUpload function, uncomment the code section that uses jsQR to automatically read and verify QR codes.

The current implementation shows a placeholder message until the library is installed.
