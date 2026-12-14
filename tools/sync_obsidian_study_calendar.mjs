import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const VAULT_DIR = "C:/Users/Admin/Documents/Amir's Obsidian Vault";
const OUTPUT_LOCAL = "C:/Users/Admin/Documents/Amir_OS/deploy/homeassistant/vault_study_data.json";
const REMOTE_DEST = "alarm@192.168.0.103:/home/alarm/homelab-dashboard/vault_study_data.json";

export function extractVaultStudyData(vaultDir = VAULT_DIR) {
  if (!fs.existsSync(vaultDir)) {
    throw new Error(`Obsidian vault not found at ${vaultDir}`);
  }

  const days = {};
  let totalMinutes = 0;
  let totalNotes = 0;

  // 1. Scan Daily Notes
  const dailyDir = path.join(vaultDir, 'Daily Notes');
  if (fs.existsSync(dailyDir)) {
    for (const f of fs.readdirSync(dailyDir)) {
      if (!f.endsWith('.md')) continue;
      const m = f.match(/^(\d{4}-\d{2}-\d{2})/);
      if (!m) continue;
      const date = m[1];
      const content = fs.readFileSync(path.join(dailyDir, f), 'utf8');
      const minMatch = content.match(/study_minutes:\s*(\d+)/i);
      const min = minMatch ? parseInt(minMatch[1], 10) : 0;
      if (!days[date]) days[date] = { date, studyMinutes: 0, notesCount: 1, dailyNote: `Daily Notes/${f}`, sessions: [], notes: [] };
      days[date].dailyNote = `Daily Notes/${f}`;
      days[date].studyMinutes = Math.max(days[date].studyMinutes, min);
    }
  }

  // 2. Scan Trackers/Sessions
  const sessDir = path.join(vaultDir, 'Trackers', 'Sessions');
  if (fs.existsSync(sessDir)) {
    for (const f of fs.readdirSync(sessDir)) {
      if (!f.endsWith('.md')) continue;
      const content = fs.readFileSync(path.join(sessDir, f), 'utf8');
      const dateMatch = content.match(/date:\s*([0-9-]+)/i);
      if (!dateMatch) continue;
      const date = dateMatch[1].trim();
      const durMatch = content.match(/duration_minutes:\s*(\d+)/i);
      const dur = durMatch ? parseInt(durMatch[1], 10) : 0;
      const titleMatch = content.match(/title:\s*([^\r\n]+)/i);
      const title = titleMatch ? titleMatch[1].trim() : f.replace('.md', '');
      const topicMatch = content.match(/topic:\s*([^\r\n]+)/i);
      const topic = topicMatch ? topicMatch[1].trim() : '';
      const outcomeMatch = content.match(/outcome:\s*([^\r\n]+)/i);
      const outcome = outcomeMatch ? outcomeMatch[1].trim() : '';

      if (!days[date]) days[date] = { date, studyMinutes: 0, notesCount: 0, sessions: [], notes: [] };
      if (!days[date].sessions.some(s => s.title === title)) {
        days[date].sessions.push({ title, topic, duration: dur, outcome, file: `Trackers/Sessions/${f}` });
        if (days[date].studyMinutes < dur) {
          days[date].studyMinutes = dur;
        }
      }
    }
  }

  // 3. Scan all vault markdown notes for note activity
  function scanNotes(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanNotes(full);
      } else if (entry.name.endsWith('.md')) {
        totalNotes++;
        try {
          const content = fs.readFileSync(full, 'utf8');
          const dMatch = content.match(/date:\s*(\d{4}-\d{2}-\d{2})/i);
          if (dMatch) {
            const d = dMatch[1];
            if (!days[d]) days[d] = { date: d, studyMinutes: 0, notesCount: 0, sessions: [], notes: [] };
            days[d].notesCount = (days[d].notesCount || 0) + 1;
            const relPath = path.relative(vaultDir, full).replace(/\\/g, '/');
            const baseName = entry.name.replace('.md', '');
            if (!days[d].notes) days[d].notes = [];
            if (!days[d].notes.some(n => n.path === relPath)) {
              days[d].notes.push({ title: baseName, path: relPath });
            }
          }
        } catch {}
      }
    }
  }
  scanNotes(vaultDir);

  // Sum study minutes
  for (const k of Object.keys(days)) {
    totalMinutes += days[k].studyMinutes;
  }

  // Sort dates
  const sortedDates = Object.keys(days).sort();
  const sortedDays = {};
  for (const d of sortedDates) {
    sortedDays[d] = days[d];
  }

  return {
    updatedAt: new Date().toISOString(),
    vaultName: "Amir's Obsidian Vault",
    totalStudyMinutes: totalMinutes,
    totalStudyHours: Number((totalMinutes / 60).toFixed(1)),
    activeStudyDaysCount: Object.values(days).filter(d => d.studyMinutes > 0).length,
    totalNotesCount: totalNotes,
    days: sortedDays
  };
}

// CLI Execution
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'))) {
  const data = extractVaultStudyData();
  fs.writeFileSync(OUTPUT_LOCAL, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Saved study data to ${OUTPUT_LOCAL} (${data.activeStudyDaysCount} active study days, ${data.totalStudyHours}h total study)`);

  try {
    execSync(`scp -o BatchMode=yes "${OUTPUT_LOCAL}" ${REMOTE_DEST}`, { stdio: 'inherit' });
    console.log(`Successfully synced to ${REMOTE_DEST}`);
  } catch (err) {
    console.error(`Warning: SCP upload to Alarm Pi failed: ${err.message}`);
  }
}
