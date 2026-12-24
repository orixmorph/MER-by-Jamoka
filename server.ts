import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  projectLocation: string;
  projectType: string;
  details: string;
}

interface StoredEnquiry extends EnquiryPayload {
  referenceId: string;
  receivedAt: string;
  crmForwarded: boolean;
}

const recentEnquiries: StoredEnquiry[] = [];

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function createReferenceId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `MER-${new Date().getFullYear()}-${num}`;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      crmConfigured: Boolean(process.env.CRM_WEBHOOK_URL?.trim()),
    });
  });

  app.get('/api/enquiries/config', (_req, res) => {
    res.json({
      crmConfigured: Boolean(process.env.CRM_WEBHOOK_URL?.trim()),
    });
  });

  app.post('/api/enquiries', async (req, res) => {
    const body = (req.body ?? {}) as Partial<EnquiryPayload>;

    const fullName = String(body.fullName ?? '').trim();
    const email = String(body.email ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const country = String(body.country ?? '').trim();
    const projectLocation = String(body.projectLocation ?? '').trim();
    const projectType = String(body.projectType ?? '').trim();
    const details = String(body.details ?? '').trim();

    const errors: Record<string, string> = {};
    if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
    if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
    if (phone.length < 6) errors.phone = 'Please enter a valid contact telephone number.';
    if (country.length < 2) errors.country = 'Please specify your country of residence.';
    if (projectLocation.length < 2) errors.projectLocation = 'Please enter the project location.';
    if (!projectType) errors.projectType = 'Please select a project scope.';

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields.',
        errors,
      });
      return;
    }

    const referenceId = createReferenceId();
    const receivedAt = new Date().toISOString();
    const webhookUrl = process.env.CRM_WEBHOOK_URL?.trim();

    if (!webhookUrl) {
      // Do NOT claim CRM delivery if no webhook/CRM integration is configured.
      recentEnquiries.push({
        referenceId,
        receivedAt,
        crmForwarded: false,
        fullName,
        email,
        phone,
        country,
        projectLocation,
        projectType,
        details,
      });

      res.status(202).json({
        ok: true,
        crmDelivered: false,
        referenceId,
        receivedAt,
        message:
          'Your project brief has been validated and drafted, but an external studio CRM endpoint (CRM_WEBHOOK_URL) is not yet connected. Please send your brief directly via email or WhatsApp below so our studio receives it immediately.',
      });
      return;
    }

    try {
      const crmResponse = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'MER by Jamoka Website',
          referenceId,
          receivedAt,
          fullName,
          email,
          phone,
          country,
          projectLocation,
          projectType,
          details,
        }),
      });

      if (!crmResponse.ok) {
        res.status(502).json({
          ok: false,
          crmDelivered: false,
          referenceId,
          message:
            'We could not reach the connected studio CRM at this moment. Please reach our team directly by email or WhatsApp.',
        });
        return;
      }

      recentEnquiries.push({
        referenceId,
        receivedAt,
        crmForwarded: true,
        fullName,
        email,
        phone,
        country,
        projectLocation,
        projectType,
        details,
      });

      res.status(200).json({
        ok: true,
        crmDelivered: true,
        referenceId,
        receivedAt,
        message:
          'Thank you. Your project enquiry has been delivered to the MER by Jamoka studio team.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        crmDelivered: false,
        referenceId,
        message:
          'The studio CRM endpoint did not respond. Please reach us directly via email or WhatsApp below.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MER by Jamoka server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
