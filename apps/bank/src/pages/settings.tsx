import { useState } from 'react';
import {
  Button,
  Choice,
  Fieldset,
  Radio,
  Switch,
  TabPanel,
  Tabs,
  toaster,
} from '@brunogutierre/tessera-react';
import { DEFAULT_PREFERENCES, type Preferences } from '../preferences';
import './settings.css';

const THEMES: { value: Preferences['theme']; label: string; hint: string }[] = [
  { value: 'fintech', label: 'Fintech', hint: 'Northvale’s own look' },
  { value: 'enterprise', label: 'Enterprise', hint: 'Calm blue for back-office tools' },
  { value: 'care', label: 'Care', hint: 'Warm and soft, made for health care' },
];
const MODES: { value: Preferences['mode']; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'Same as my device' },
];
const ALERTS = [
  { id: 'large', label: 'Purchases over $500', on: true },
  { id: 'low', label: 'Chequing balance under $200', on: true },
  { id: 'deposit', label: 'Deposits and payroll', on: false },
  { id: 'statement', label: 'Monthly statement ready', on: true },
];

interface SettingsProps {
  preferences: Preferences;
  onChange: (next: Preferences) => void;
}

export function Settings({ preferences, onChange }: SettingsProps) {
  const set = <K extends keyof Preferences>(key: K, value: Preferences[K]) =>
    onChange({ ...preferences, [key]: value });
  const [alerts, setAlerts] = useState(
    () => new Set(ALERTS.filter((alert) => alert.on).map((alert) => alert.id)),
  );

  return (
    <Tabs className="settings" label="Settings sections" defaultSelected="appearance">
      <TabPanel value="appearance" label="Appearance">
        <div className="settings__panel">
          <p className="settings__intro">
            Northvale is built with Tessera, so the whole app can switch theme, mode and reading
            direction at once. Your choice is saved in this browser.
          </p>

          <Fieldset legend="Theme">
            {THEMES.map((theme) => (
              <Choice key={theme.value}>
                <Radio
                  name="theme"
                  value={theme.value}
                  checked={preferences.theme === theme.value}
                  onChange={() => set('theme', theme.value)}
                />
                <span>
                  {theme.label} <span className="settings__hint">{theme.hint}</span>
                </span>
              </Choice>
            ))}
          </Fieldset>

          <Fieldset legend="Mode" orientation="horizontal">
            {MODES.map((mode) => (
              <Choice key={mode.value}>
                <Radio
                  name="mode"
                  value={mode.value}
                  checked={preferences.mode === mode.value}
                  onChange={() => set('mode', mode.value)}
                />
                {mode.label}
              </Choice>
            ))}
          </Fieldset>

          <Choice>
            <Switch
              checked={preferences.dir === 'rtl'}
              onChange={(event) => set('dir', event.target.checked ? 'rtl' : 'ltr')}
            />
            Right-to-left layout, as for Arabic or Hebrew
          </Choice>

          <div>
            <Button variant="secondary" onClick={() => onChange(DEFAULT_PREFERENCES)}>
              Reset appearance
            </Button>
          </div>
        </div>
      </TabPanel>

      <TabPanel value="alerts" label="Alerts">
        <div className="settings__panel">
          <Fieldset legend="Send me an alert for" hint="Alerts arrive by push notification.">
            {ALERTS.map((alert) => (
              <Choice key={alert.id}>
                <Switch
                  checked={alerts.has(alert.id)}
                  onChange={(event) => {
                    const next = new Set(alerts);
                    if (event.target.checked) next.add(alert.id);
                    else next.delete(alert.id);
                    setAlerts(next);
                    toaster.show({
                      message: `${event.target.checked ? 'Turned on' : 'Turned off'}: ${alert.label}.`,
                    });
                  }}
                />
                {alert.label}
              </Choice>
            ))}
          </Fieldset>
        </div>
      </TabPanel>
    </Tabs>
  );
}
