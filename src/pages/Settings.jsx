import './Settings.css'

function Settings({ settings, setSettings, defaultSettings }) {

  const updateSetting = (name, value) => {
    setSettings(previous => ({
      ...previous,
      [name]: value
    }))
  }

  const resetSettings = () => {
    const confirmed = window.confirm(
      'Are you sure you want to reset all settings?'
    )

    if (confirmed) {
      setSettings({ ...defaultSettings })
    }
  }

  return (
    <div className="settings-page">

      <div className="settings-heading">
        <h1>My Settings ⚙️</h1>
        <p>Customize your Task Manager experience.</p>
      </div>

      {/* Appearance */}
      <section className="settings-card">

        <div className="settings-card-heading">
          <span className="settings-icon">🎨</span>
          <div>
            <h2>Appearance</h2>
            <p>Personalize how your application looks.</p>
          </div>
        </div>

        <div className="setting-item">
          <div>
            <h3>Theme</h3>
            <p>Choose light or dark appearance.</p>
          </div>

          <select
            value={settings.theme}
            onChange={e => updateSetting('theme', e.target.value)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        <div className="setting-item">
          <div>
            <h3>Font Size</h3>
            <p>Adjust the text size throughout the application.</p>
          </div>

          <select
            value={settings.fontSize}
            onChange={e => updateSetting('fontSize', e.target.value)}
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </div>

        <div className="setting-item">
          <div>
            <h3>Font Style</h3>
            <p>Choose your preferred font.</p>
          </div>

          <select
            value={settings.fontStyle}
            onChange={e => updateSetting('fontStyle', e.target.value)}
          >
            <option value="default">Default</option>
            <option value="arial">Arial</option>
            <option value="georgia">Georgia</option>
          </select>
        </div>

        <div className="font-preview">
          <strong>Font Preview</strong>
          <p>This is how your Task Manager text will look.</p>
        </div>

      </section>

      {/* Notifications */}
      <section className="settings-card">

        <div className="settings-card-heading">
          <span className="settings-icon">🔔</span>
          <div>
            <h2>Notifications</h2>
            <p>Manage your reminder preferences.</p>
          </div>
        </div>

        <div className="setting-item">
          <div>
            <h3>Task Reminders</h3>
            <p>Enable or disable task reminder preferences.</p>
          </div>

          <label className="settings-switch">
            <input
              type="checkbox"
              checked={settings.taskReminders}
              onChange={e =>
                updateSetting('taskReminders', e.target.checked)
              }
            />
            <span className="switch-slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <div>
            <h3>Due Date Notifications</h3>
            <p>Enable or disable due date notification preferences.</p>
          </div>

          <label className="settings-switch">
            <input
              type="checkbox"
              checked={settings.dueDateNotifications}
              onChange={e =>
                updateSetting('dueDateNotifications', e.target.checked)
              }
            />
            <span className="switch-slider"></span>
          </label>
        </div>

      </section>

      {/* Reset */}
      <section className="settings-card">

        <div className="settings-card-heading">
          <span className="settings-icon">🔄</span>
          <div>
            <h2>Manage Preferences</h2>
            <p>Restore the default application settings.</p>
          </div>
        </div>

        <button
          type="button"
          className="reset-settings-btn"
          onClick={resetSettings}
        >
          Reset Settings
        </button>

      </section>

    </div>
  )
}

export default Settings