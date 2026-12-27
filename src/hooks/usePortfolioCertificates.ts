import { useEffect, useState } from 'react';
import {
  subscribeCertificates,
  type PortfolioCertificateRecord,
} from '../services/portfolioBackend';

export function usePortfolioCertificates(): {
  liveCertificates: PortfolioCertificateRecord[];
} {
  const [liveCertificates, setLiveCertificates] = useState<PortfolioCertificateRecord[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeCertificates(
      (certs) => {
        setLiveCertificates(certs);
      },
      () => {
        // Keep static portfolio certificates intact if Realtime Database rules restrict public reads.
        setLiveCertificates([]);
      }
    );
    return () => unsubscribe();
  }, []);

  return { liveCertificates };
}
