import https from 'https';
import fs from 'fs';
import path from 'path';
import { env } from './env';

export const createHttpsServer = (app: any) => {
  if (env.NODE_ENV !== 'production') {
    return null;
  }

  const certPath = path.join(__dirname, '../../certs');
  const options = {
    key: fs.readFileSync(path.join(certPath, 'privkey.pem')),
    cert: fs.readFileSync(path.join(certPath, 'cert.pem')),
    ca: fs.readFileSync(path.join(certPath, 'chain.pem'))
  };

  return https.createServer(options, app);
};
